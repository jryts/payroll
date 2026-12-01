const MyModel = require('../../../core/MyModel');
const HttpException = require('../../../utils/HttpException.utils');
const { validationResult } = require('express-validator');
const { generateUserprefix, generateId } = require('../../../utils/common.utils');
const { formatData } = require("../../../utils/settings");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

class Leave {
    tblemployees = 'employees';
    tblleaves = 'leaves';
    tblleaveDetails = 'leaveDetails';
    tblleavetype = 'leaveTypes';
    tblleavestatus = 'leaveStatus';
    tblleavemonthly = 'leaveMonthly';

    createLeave = async (req, res, next) => {
        const tblleaveDetails = this.tblleaveDetails;

        const {
            empNumber,
            applydate,
            leavetype,
            noofdays,
            reason,
        } = req.body

        this.checkValidation(req);

        let leaveDetails = {
            empNumber: empNumber,
            applydate: applydate,
            leavetype: leavetype,
            noofdays: noofdays,
            reason: reason,
            status: 'Pending',
        }

        const resultLeaveDetails = await MyModel.insert(`${tblleaveDetails}`, leaveDetails);
        if (resultLeaveDetails == 0) {
            console.log('Something went wrong');
            throw new HttpException(500, 'Something went wrong adding tblleaves');
        }
        //update the balance field of leave table

        const formatted = formatData({ message: 'Leave was submitted!', insertId: resultLeaveDetails });
        res.status(200).send(formatted);
    }

    getLeaveTypes = async (req, res, next) => {
        const tblleavetype = this.tblleavetype;
        const options = {
            select: '*'
        }
        const response = await MyModel.getRows(tblleavetype, options);
        if (!response) {
            throw new HttpException(404, 'LeaveType  not found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    getLeaveStatuses = async (req, res, next) => {
        const tblleavestatus = this.tblleavestatus;
        const options = {
            select: '*',
        }
        const response = await MyModel.getRows(tblleavestatus, options);
        if (!response) {
            throw new HttpException(404, 'LeaveStatus  not found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    updateStatus = async (req, res, next) => {
        const tblleaveDetails = this.tblleaveDetails;

        const { status,  reviewedby} = req.body;
        this.checkValidation(req);

        const set = {
            status: status,
            reviewedby: reviewedby,
            revieweddate: status!='Applied'? '': new Date().toString(),

        };
        const where = {
            count: req.body.count,
        };

        const result = await MyModel.update(tblleaveDetails, set, where);
        if (!result) {
            throw new HttpException(404, 'Something went wrong');
        }
        //update leave balance
        await this._updateLeaveBalance(count, status);
        const { affectedRows, changedRows, info } = result;
        console.log(result);
        const message = !affectedRows ? 'Data not found' :
            affectedRows && changedRows ? 'Data updated successfully' :
                affectedRows && !changedRows ? 'Data was found but already up to date' : "Update failed!";

        const formatted = formatData({ message, info });
        res.status(200).send(formatted);
    }

    getLeaves = async (req, res, next) => {
        const tblleaves = this.tblleaves;
        const options = {
            select: `employees.count,empNumber,employees.status,firstname,lastname, 
                        vlCredit, vlBalance, 
                        slCredit, slBalance,
                        flCredit, flBalance,
                        privCredit, privBalance,
                        spCredit, spBalance,
                        employeeType.type empType`,
            where:{"employees.status !=":"Deleted"},
            join: {
                "employees": "leaves.fkEmpNumber = employees.empNumber",
                "employeeDetails": "employeeDetails.fkCount = employees.count",
                "employeeType": "employeeType.count = employeeDetails.fkEmpType",
            },
            order: "lastname"
        }

        const response = await MyModel.getRows(tblleaves, options);
        if (!response) {
            throw new HttpException(404, 'No leave found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    getLeavesByEmpType = async (req, res, next) => {
        const tblleaves = this.tblleaves;
        
        const options = {
            select: `employees.count,empNumber,employees.status,firstname,lastname, 
                vlCredit, vlBalance, 
                slCredit, slBalance,
                flCredit, flBalance,
                privCredit, privBalance,
                spCredit, spBalance,
                employeeType.type empType`,
            where:{
                "employees.status !=":"Deleted",
                "employeeDetails.fkEmpType": req.body.fkEmpType,
            },
            join: {
                "employees": "leaves.fkEmpNumber = employees.empNumber",
                "employeeDetails": "employeeDetails.fkCount = employees.count",
                "employeeType": "employeeType.count = employeeDetails.fkEmpType",
            }
        }
        //console.log("options",options);
        const response = await MyModel.getRows(tblleaves, options);
        if (!response) {
            throw new HttpException(404, 'No leave found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    getLeaveDetailsById = async (req, res, next) => {
        const tblleaveDetails = this.tblleaveDetails;

        let _where = (req.body.fkEmpNumber === '' || req.body.fkEmpNumber === '0') ?
        { "leaveDetails.fkStatus !=":6}
        :
        {
            "leaves.fkEmpNumber": req.body.fkEmpNumber,
            "leaveDetails.fkStatus !=":6
        }

        const options = {
            select: `employees.empNumber, CONCAT(employeeDetails.firstname,' ', employeeDetails.lastname) name,
                        leaveTypes.type, dateFrom, dateTo, reason, leaveStatus.statusName status, 
                        appliedDate, reviewedBy, reviewedDate`,
            where: _where,
            join: {
                "leaves": "leaves.count = leaveDetails.fkCount",
                "leaveTypes": "leaveTypes.count = leaveDetails.fkLeaveType",
                "leaveStatus": "leaveStatus.count = leaveDetails.fkStatus",
                "employees": "employees.empNumber = leaves.fkEmpNumber",
                "employeeDetails": "employeeDetails.fkCount = employees.count"  
            },
            order:"leaveDetails.fkStatus"
        }

        const response = await MyModel.getRows(tblleaveDetails, options);
        if (!response) {
            throw new HttpException(404, 'No leave found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    getLeaveDetailsByStatus = async (req, res, next) => {
        const tblleaveDetails = this.tblleaveDetails;
        const options = {
            where:{"fkStatus =": req.body.fkStatus },
        }

        const response = await MyModel.getRows(tblleaveDetails, options);
        if (!response) {
            throw new HttpException(404, 'No leave found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    getEmployeeLeaveStatus = async (req, res, next) => {
        const tblemployeeleaveDetails = this.tblemployeeleaveDetails;
        const options = {
            where:{
                "empNumber =": req.body.empNumber, 
                "dateFrom = ": req.body.dateFrom,
            },
        }

        const response = await MyModel.getRows(tblemployeeleaveDetails, options);
        if (!response) {
            throw new HttpException(404, 'No leave detail(s) found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    //not final logic
    getLeaveBalance = async (req, res, next) => {
        const tblemployeeleaves = this.tblemployeeleaves;
        let noofdays = req.body.noofdays;
        const options = {
            select: ` empNumber,  (credit - ${noofdays}) as balance`,
            
            where:{
                "leave.empNumber =": req.body.empNumber, 
            },
            join: {
                "leaveDetails": "leaveDetails.fkCount = leave.count",
                "employeeDetails": "employees.empNumber = leaveDetails.fkEmpNumber",
            },
            group:{
                "empNumber ": "employeeleaves.empNumber",

            }
        }

        

        const response = await MyModel.getRows(tblemployeeleaves, options);
        if (!response) {
            throw new HttpException(404, 'No leave found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    _updateLeaveBalance = async (detCount, status) =>{

        const leaveDetails = await this._getLeave(detCount);
        //console.log('leaveDetails : ',leaveDetails);
        const { count, fkLeaveType, noOfDays, vlBalance, vlUsed, slBalance, slUsed, flBalance, privBalance, spBalance } = leaveDetails[0];
        // console.log('count : ',count);
        // console.log('status : ',status);
        let set = null;
        let where = {  "count": count };
        if(status === '2')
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
        else if(status === '3' || status === '4')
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


    getLeavesDetailsForMonth = async(req, res, next)=> {

        const{ fkEmpNumber, period} = req.body;
        const options = {
            select: '*',
            where:{
                "fkEmpNo =": fkEmpNumber, 
                "period": period,
            },
        }

        const response = await MyModel.getRows('leaveMonthly', options);
        if (!response) {
            throw new HttpException(404, 'No data found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted); 
    }
    getMonthlyLeaves= async(req, res, next)=> {
        const{ fkEmpNumber } = req.body;
        //console.log(req.body);

        const options = {
            select: '*',
            where:{
                "fkEmpNo": fkEmpNumber, 
            },
        }
        const response = await MyModel.getRows('leaveMonthly', options);
        console.log("leaveMonthly response ",response);
        if (!response) {
            throw new HttpException(404, 'No data found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted); 
    }

    generateLeaveMonthlyTotal = async (req, res, next) => {

        const date = new Date();
        let lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
        let year = lastDay.getFullYear().toString();
        let month = (lastDay.getMonth() +1).toString();
        let period = month + '-' + year;
        const { fkEmpNumber, earned  } = req.body;
        let earning = earned;

        if(fkEmpNumber === "" || fkEmpNumber === "All"){  
            //get list of all employees
            const employees = await this._getEmployees();
            //console.log(employees);
            if(!employees){
                console.log('Something went wrong');
                throw new HttpException(500, 'Something went wrong adding employee table');
            }
            //generate monthly calculation of leaves for each employee
            employees.forEach(emp => {
                //console.log(emp);
                if(emp.type === "Regular" || emp.type === "Temporary Regular") { 
                    earning = 1.25 
                    this._generate(emp.empNumber, period, earning);
                    console.log("Generate monthly leaves for regular and temporary regular");
                }
                // else if(emp.employeeType === "3") { 
                //     earned = 0.5 
                //     //manual generate because monthly working days are not fix
                // }
                
            });

        }else{

            //console.log("req.body", req.body);
            this._generate(fkEmpNumber, period, earned);
        }

        const formatted = formatData({ message: 'Leave was calculated for all employees!'});
        res.status(200).send(formatted);
    }

    _generate = async (empNumber, period, earned) =>{
        console.log('_getMonthlyLeave request');
        const retValue = await this._getMonthlyLeave(empNumber, period);
        console.log('_getMonthlyLeave returned',retValue);
        let exist = retValue.length > 0;

        let particulars ='';
        let description ='';
        let vlUsed =0;
        let vlBalance =earned;
        let slUsed =0;
        let slBalance =earned;

        //get employee approved leave for the month
        const objApprovedLeaves = await this._getMonthlyApprovedLeave(empNumber);
        //console.log('objApprovedLeaves',objApprovedLeaves);
        if(objApprovedLeaves.length > 0){
            particulars = objApprovedLeaves[0].particulars;
            description = objApprovedLeaves[0].description
        }

        //get last month 
        const date = new Date();
        //date.setMonth(date.getMonth());
        let year = date.getFullYear().toString();
        let month = date.getMonth().toString();
        const prevPeriod = month + '-' + year;
        // console.log('date',date);
        // console.log('month',month);
        // console.log('year',year);
        // console.log('previous period',prevPeriod);
        // console.log('current period',period);
        const preLeave = await this._getMonthlyLeave(empNumber, prevPeriod);
        //console.log('previous month',preLeave);
        vlBalance = preLeave===null ? earned : (preLeave.length=== 0? earned : parseFloat(preLeave[0].vlBalance) + earned);
        slBalance = preLeave===null ? earned : (preLeave.length=== 0? earned : parseFloat(preLeave[0].slBalance) + earned);


        const objVL = await this._getMonthlyApprovedVacationLeave(empNumber);
        //console.log('vacation leave',objVL);
        vlUsed = objVL.length ===0? 0: (objVL[0].vlUsed === null ? 0 : objVL[0].vlUsed);
        vlBalance = parseFloat(vlBalance) - parseFloat(vlUsed);
        // console.log('objVL length',objVL.length);
        // console.log('objvlUsed',objVL[0].vlUsed);
        // console.log('vlUsed',vlUsed);
        
        const objSL = await this._getMonthlyApprovedSickLeave(empNumber);
        //console.log('sick leave',objSL);
        slUsed = objSL.length ===0? 0: (objSL[0].slUsed === null ? 0 : objSL[0].slUsed);
        slBalance = parseFloat(slBalance) - parseFloat(slUsed);
         

        if(!exist){
            //todo create monthly leave record
            let leaveMonthly = {
                fkEmpNo: empNumber,
                period: period,
                particulars: particulars??'',
                vlEarned: earned,
                vlUsed: vlUsed??0,
                vlBalance: vlBalance??earned,
                slEarned: earned,
                slUsed: slUsed??0,
                slBalance: slBalance??earned,
                description: description??'',
            }
            //console.log(leaveMonthly);

            const resultLeaveDetails = await MyModel.insert(this.tblleavemonthly, leaveMonthly);
            if (!resultLeaveDetails) {
                console.log('Something went wrong');
                throw new HttpException(500, 'Something went wrong adding leaveMonthly');
            }
        } else{
            const set = {  
                particulars: particulars??'',
                vlEarned: earned,
                vlUsed: vlUsed??0,
                vlBalance: vlBalance??earned,
                slEarned: earned,
                slUsed: slUsed??0,
                slBalance: slBalance??earned,
                description: description??'',
            };
            const where = {  fkEmpNo: empNumber, period: period };
            // console.log('set',set);
            // console.log('where',where);
    
            const result = await MyModel.update(this.tblleavemonthly, set, where);
            if (!result) {
                throw new HttpException(404, 'Something went wrong');
            }
        }

        return true;
    }
    _getEmployees = async () => {
        const tblemployees = this.tblemployees;
        const options = {
            select: `employees.count,empNumber,employeeType.type,employees.status,
                    firstname,lastname,birthdate,address,roleName,departmentName,
                    sss,tin,pagibig,philhealth,
                    employeeDetails.count as employeeDetailCount`,
            where: { 
                "employees.status !=": "Deleted",
             },
            join: {
                "employeeDetails": "employeeDetails.fkCount = employees.count",
                "Roles": "Roles.count = employeeDetails.fkRole",
                "department": "department.count = Roles.fkDepartment",
                "employeeType": "employeeType.count = employeeDetails.fkEmpType",
            }
        }
        const response = await MyModel.getRows(tblemployees, options);
        if (!response) {
            throw new HttpException(404, 'Employees  not found');
        }
        return response;
    }
    /*
    Get particulars and description
    */
    _getMonthlyApprovedLeave = async (empNo) => {
        const tblleaveDetails = this.tblleaveDetails;
        const date = new Date();
        var firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
        var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 1);

        let _where = {
            "leaves.fkEmpNumber": empNo,
            "fkStatus": 2,
            "dateFrom >": firstDay,
            "dateFrom <=": lastDay,
        }
        const options = {
            select: `fkEmpNumber empNumber,  
                    CONCAT(Convert(sum(noOfDays), char),' total leaves') particulars, 
                    GROUP_CONCAT(description SEPARATOR ', ') description`,
            where: _where,
            join: {
                "leaves": "leaves.count = leaveDetails.fkCount",
            },
            group:"fkEmpNumber",
        }

        const response = await MyModel.getRows(tblleaveDetails, options);
        if (!response) {
            throw new HttpException(404, 'No leave found');
        }
        return response;
    }

    /*
    Get earned and balance vacation leaves with in the month 
    */
    _getMonthlyApprovedSickLeave = async (empNo) => {
        const tblleaveDetails = this.tblleaveDetails;
        let date = new Date();
        var firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
        var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 1);
        let _where = {
            "leaves.fkEmpNumber": empNo,
            "fkStatus": 2,
            "fkLeaveType": 1,
            "dateFrom >": firstDay,
            "dateFrom <=": lastDay,
        }
        const options = {
            select: `sum(noOfDays) slUsed`,
            where: _where,
            join: {
                "leaves": "leaves.count = leaveDetails.fkCount",
            },
            //group: "fkEmpNumber, leaves.slEarned, leaves.slBalance"
        }
        //console.log('SL options',options);
        const response =  await MyModel.getRows(tblleaveDetails, options);
        if (!response) {
            throw new HttpException(404, 'No leave found');
        }
        return response;
    }
/*
    Get earned and balance vacation leaves with in the month 
    */
    _getMonthlyApprovedVacationLeave = async (empNo) => {
        const tblleaveDetails = this.tblleaveDetails;
        let date = new Date();
        var firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
        var lastDay = new Date(date.getFullYear(), date.getMonth() +1, 1);
        let _where = {
            fkEmpNumber: empNo,
            fkStatus: 2,
            fkLeaveType: 2,
            "dateFrom >": firstDay,
            "dateFrom <=": lastDay,
        }
        const options = {
            select: `sum(noOfDays) vlUsed`,
            where: _where,
            join: {
                "leaves": "leaves.count = leaveDetails.fkCount",
            },
            //group: "fkEmpNumber, leaves.vlEarned, leaves.vlBalance"
        }
        //console.log('VL options',options);
        const response = await MyModel.getRows(tblleaveDetails, options);
        if (!response) {
            throw new HttpException(404, 'No leave found');
        }
        return response;
    }

   
    _getMonthlyLeave = async (empNo, period) => {

        let _where = {
            "fkEmpNo": empNo,
            "period": period,
        }
        const options = {
            select: `*`,
            where: _where
        }
    
        const response = await MyModel.getRows(this.tblleavemonthly, options);
        if (!response) {
            throw new HttpException(404, 'No leave found');
        }
        return response;
       
    }


    

    checkValidation = (req) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            throw new HttpException(400, 'Validation failed', errors);
        }
    }

}

module.exports = new Leave;