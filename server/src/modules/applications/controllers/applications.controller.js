const MyModel = require('../../../core/MyModel');
const HttpException = require('../../../utils/HttpException.utils');
const { validationResult } = require('express-validator');
const { generateUserprefix, generateId } = require('../../../utils/common.utils');
const { formatData } = require("../../../utils/settings");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

class LeaveApplication {
    tblleaveDetails = 'leaveDetails';
    tblleaves = 'leaves';

    getLeaves = async (req, res, next) => {
        const options = {
            select: `leaveDetails.*,
                     leaveDetails.count as leaveCount,
                     leaves.*,
                     leaveTypes.type,
                     leaveStatus.statusName,
                     employeeDetails.firstname,
                     employeeDetails.lastname,
                     employees.empNumber
                    `,
            where: {
                "employees.Status": "Active",
                "leaveDetails.fkStatus !=":6
            },
            join: {
                "leaveDetails": "leaveDetails.fkCount = leaves.count",
                "leaveStatus": "leaveStatus.count = leaveDetails.fkStatus",
                "leaveTypes": "leaveTypes.count = leaveDetails.fkLeaveType",
                "employees": "employees.empNumber = leaves.fkEmpNumber",
                "employeeDetails": "employeeDetails.fkCount = employees.count"
            },
            //order: "leaveDetails.fkStatus, employeeDetails.lastname"
        }
        //console.log(options);
        const response = await MyModel.getRows('leaves', options);
        if (!response) {
            throw new HttpException(404, 'leaves  not found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    updateStatus = async (req, res, next) => {

        const {count, status, reviewedBy } = req.body;
        let set = {
            fkStatus: status,
            reviewedBy: reviewedBy ,
            reviewedDate: new Date(),
        };
        let where = {
            count: `${count}`
        };

        const result = await MyModel.update('leaveDetails', set, where);
        if (!result) {
            throw new HttpException(404, 'Something went wrong');
        }

        //TODO update the leave balance from leaves table depends on the leave type
        await this._updateLeaveBalance(count, status);
        
        //console.log(result);


        const { affectedRows, changedRows, info } = result;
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

        console.log(options);
        const response = await MyModel.getRows('leaves', options);
        console.log(response);
        if (!response) {
            throw new HttpException(404, 'leaves  not found');
        }
        return response;
    }
    _updateLeaveBalance = async (fkCount, status) =>{
        const leaveDetails = await this._getLeave(fkCount);
        //console.log('leaveDetails : ',leaveDetails);
        const { count, fkLeaveType, noOfDays, vlBalance, vlUsed, slBalance, slUsed, flBalance, privBalance, spBalance } = leaveDetails[0];
        //console.log('count : ',count);
        //console.log('status : ',status);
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
        else if(status === '4')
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

        console.log('set : ',set);
        console.log('where : ',where);
        if(set != null){
            const result = await MyModel.update('leaves', set, where);
            if (!result) {
                throw new HttpException(404, 'Something went wrong');
            }
            console.log('update leave balance result : ', result);
        }
    }



}


module.exports = new LeaveApplication;
