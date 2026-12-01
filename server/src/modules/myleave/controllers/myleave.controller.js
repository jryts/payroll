const MyModel = require('../../../core/MyModel');
const HttpException = require('../../../utils/HttpException.utils');
const { validationResult } = require('express-validator');
const { generateUserprefix, generateId } = require('../../../utils/common.utils');
const { formatData } = require("../../../utils/settings");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

class MyLeave {
    tblleaveDetails = 'leaveDetails';
    tblleaves = 'leaves';

    applyLeave = async (req, res, next) => {
        //this.checkValidation(req);
        const tblleaveDetails = this.tblleaveDetails;
        const tblleaves = this.tblleaves;
        if (req.body.description === undefined) {
            req.body.description = null;
        }

        const {
            fkLeaveType,
            reason,
            dateFrom,
            dateTo,
            fkEmpNumber,
            commutation,
            noOfDays,
            description
        } = req.body

        // let leaveData = {
        //     fkEmpNumber: fkEmpNumber,
        // }
        //const resultLeave = await MyModel.getRows(`${tblleaves}`, leaveData);
        const resultLeave = await this._getLeaveCred(fkEmpNumber);
        console.log(resultLeave)
        if (resultLeave === 0) {
            console.log('No leave credentials found');
            throw new HttpException(500, 'Something went wrong adding of Leave Application');
        } else {

            let applicationData = {
                fkCount: resultLeave[0].count,
                appliedDate: new Date(),
                fkStatus: 1,
                fkLeaveType: fkLeaveType,
                reason: reason,
                commutation: commutation,
                description: description,
            }

            const numDays = JSON.parse(noOfDays);

            const { numberDays } = numDays;
            if (typeof numberDays === 'object') {
                applicationData.dateFrom = new Date(numberDays.month1.from);
                applicationData.dateTo = new Date(numberDays.month1.to);
                applicationData.noOfDays = parseInt(numberDays.month1.noOfDays);

                applicationData.description = applicationData.dateFrom.toString() + 
                        (parseInt(numberDays) === 1)? '': ' - ' + applicationData.dateTo.toString();
                await MyModel.insert(`${tblleaveDetails}`, applicationData);


                applicationData.dateFrom = new Date(numberDays.month2.from);
                applicationData.dateTo = new Date(numberDays.month2.to);
                applicationData.noOfDays = parseInt(numberDays.month2.noOfDays);
                applicationData.description = applicationData.dateFrom.toString() + 
                        (parseInt(numberDays) === 1)? '': ' - ' + applicationData.dateTo.toString();
                await MyModel.insert(`${tblleaveDetails}`, applicationData);
            } else {
                applicationData.dateFrom = dateFrom;
                applicationData.dateTo = dateTo;
                applicationData.noOfDays = parseInt(numberDays);
                applicationData.description = applicationData.dateFrom.toString() + 
                        (parseInt(numberDays) === 1)? '': ' - ' + applicationData.dateTo.toString();
                await MyModel.insert(`${tblleaveDetails}`, applicationData);
            }

            const formatted = formatData({ message: 'Leave Application was created!', insertId: resultLeave });
            res.status(200).send(formatted);
        }
    }


    getLeaveTypes = async (req, res, next) => {
        const options = {
            select: 'leaveTypes.*'
        }
        const response = await MyModel.getRows('leaveTypes', options);
        if (!response) {
            throw new HttpException(404, 'leaveTypes  not found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    getLeaves = async (req, res, next) => {
        const { fkEmpNumber } = req.body;

        const options = {
            select: `leaveDetails.*, leaveTypes.type, leaveStatus.statusName, 
                        CONCAT(employeeDetails.firstname,' ', employeeDetails.lastname) empName`,
            where: {
                "fkEmpNumber": fkEmpNumber,
                "fkStatus !=": 6
            },
            join: {
                "leaveDetails": "leaveDetails.fkCount = leaves.count",
                "leaveStatus": "leaveStatus.count = leaveDetails.fkStatus",
                "leaveTypes": "leaveTypes.count = leaveDetails.fkLeaveType",
                "employees": "employees.empNumber = leaves.fkEmpNumber",
                "employeeDetails": "employeeDetails.fkCount = employees.count"  
            },
            order: "appliedDate Desc"
        }
        const response = await MyModel.getRows('leaves', options);
        if (!response) {
            throw new HttpException(404, 'leaves  not found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    updateStatus = async (req, res, next) => {
        const tblemployees = this.tblemployees;
        const {count, status, reviewedBy, isRestored} = req.body;
        console.log(req.body);
        const set = {
            fkStatus: status,
            reviewedBy: reviewedBy ,
            reviewedDate: new Date(),
        };
        const where = {
            count: count
        };
     console.log(set);
     console.log(where);

        const result = await MyModel.update('leaveDetails', set, where);
        console.log(result);
        if (!result) {
            throw new HttpException(404, 'Something went wrong');
        }
        if(!isRestored){
            //TODO update the leave balance from leaves table depends on the leave type
            await this._updateLeaveBalance(count, status);
        }
        
        //handle response message   
        const { affectedRows, changedRows, info } = result;
        console.log(result);
        const message = !affectedRows ? 'Data not found' :
            affectedRows && changedRows ? 'Data updated successfully' :
                affectedRows && !changedRows ? 'Data was found but already up to date' : "Update failed!";

        const formatted = formatData({ message, info });
        res.status(200).send(formatted);
    }

    _getLeave = async (count) => {
        const options = {
            select: ` leaves.*,  
                      leaveDetails.noOfDays, leaveDetails.fkLeaveType`,
            where: {
                "leaveDetails.count": count
            },
            join: {
                "leaveDetails": "leaveDetails.fkCount = leaves.count",
            }
        }

        //console.log(options);
        const response = await MyModel.getRows('leaves', options);
        console.log(response);
        if (!response) {
            throw new HttpException(404, 'leaves  not found');
        }
        return response;
    }
    _getLeaveCred = async (empNo) => {
        const options = {
            select: `*`,
            where: {
                "fkEmpNumber": empNo
            }
        }
        const response = await MyModel.getRows('leaves', options);
        if (!response) {
            throw new HttpException(404, 'leaves  not found');
        }
        return response;
    }

    _updateLeaveBalance = async (detCount, status) =>{

        const leaveDetails = await this._getLeave(detCount);
        //console.log('leaveDetails : ',leaveDetails);
        const { count, fkLeaveType, noOfDays, vlBalance, vlUsed, slBalance, slUsed, flBalance, privBalance, spBalance } = leaveDetails[0];
        // console.log('count : ',count);
        // console.log('status : ',status);
        let set = null;
        let where = {  "count": count };
        if(status === '3')
        {
            if(fkLeaveType === '1'){
                set = {
                    slBalance: parseInt(slBalance) - noOfDays,
                    slUsed: parseInt(slUsed) + noOfDays
                }
            }
            else if(fkLeaveType === '2'){
                set = {
                    vlBalance: parseInt(vlBalance) -  noOfDays,
                    vlUsed:  parseInt(vlUsed) + noOfDays
                }

            }
            else if(fkLeaveType === '7'){
                set = {
                    flBalance: parseInt(flBalance) - noOfDays
                }
            }
            else if(fkLeaveType === '8'){
                set = {
                    privBalance: parseInt(privBalance) - noOfDays
                }
            }
            else if(fkLeaveType === '9'){
                set = {
                    spBalance: parseInt(spBalance) - noOfDays
                }
            }
        }
        else
        {
            if(fkLeaveType === '1'){
                set = {
                    slBalance: parseInt(slBalance) + noOfDays,
                    slUsed:  parseInt(slUsed) - noOfDays
                }
            }
            else if(fkLeaveType === '2'){
                set = {
                    vlBalance: parseInt(vlBalance) + noOfDays,
                    vlUsed: parseInt(vlUsed) - noOfDays
                }
            }
            else if(fkLeaveType === '7'){
                set = {
                    flBalance: parseInt(flBalance) + noOfDays
                }
            }
            else if(fkLeaveType === '8'){
                set = {
                    privBalance: parseInt(privBalance) + noOfDays
                }
            }
            else if(fkLeaveType === '9'){
                set = {
                    spBalance: parseInt(spBalance) + noOfDays
                }
            }
        }

        // console.log('set : ',set);
        // console.log('where : ',where);
        if(set != null){
            const result = await MyModel.update('leaves', set, where);
            if (!result) {
                throw new HttpException(404, 'Something went wrong');
            }
            console.log('update leave balance result : ', result);
        }
    }




}


module.exports = new MyLeave;
