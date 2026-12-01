const MyModel = require('../../../core/MyModel');
const HttpException = require('../../../utils/HttpException.utils');
const { validationResult } = require('express-validator');
const { generateUserprefix, generateId } = require('../../../utils/common.utils');
const { formatData } = require("../../../utils/settings");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

/******************************************************************************
 *                              Employee Controller
 ******************************************************************************/
class Employee {
    tblemployees = 'employees';
    tblemployeeDetails = 'employeeDetails';
    tbldepartment = 'department';
    tblRoles = 'Roles';
    tblemployeeType = 'employeeType';


    checkEmail = async (req, res, next) => {
        const { email, idToken, type } = req.body

        const reqAllowed = (type === 'googleAuth' || type === 'facebookAuth') && idToken !== null;

        if (!reqAllowed)
            throw new HttpException(404, req.body);

        const tableName = this.tableName;
        const options = {
            select: 'email',
            where: { "email": email },
            join: { "user_details": "user_details.user_id = users.user_id" }
        }

        const user = await MyModel.getRows(tableName, options);

        if (user.length === 0) {
            throw new HttpException(401, 'User not found');
        } else {
            res.status(200).send({ user_exist: true, message: 'User exists, proceed authentication.', code: 'AU001' });
        }
    }

    createEmloyee = async (req, res, next) => {
        const tblemployees = this.tblemployees;
        const tblemployeeDetails = this.tblemployeeDetails;

        const {
            lastname,
            firstname,
            birthdate,
            address,
            fkRole,
            fkEmpType,
            tin,
            pagibig,
            philhealth,
            sss,
            middlename,
            email
        } = req.body

        //console.log(req.body);

        let prefix = await generateUserprefix();
        let ID = await generateId(prefix, 5);
        let year = new Date().getFullYear().toString();
        let Password = await bcrypt.hash(year, 8);

        this.checkValidation(req);

        let usersData = {
            username: ID,
            password: Password,
            status: "Active",
            empNumber: ID,
        }

        const resultEmp = await MyModel.insert(`${tblemployees}`, usersData);
        if (resultEmp == 0) {
            console.log('Something went wrong');
            throw new HttpException(500, 'Something went wrong adding users');
        } else {
            let empDetails = {
                fkCount: resultEmp,
                firstname: firstname,
                lastname: lastname,
                email: email,
                birthdate: birthdate,
                address: address,
                fkRole: fkRole,
                fkEmpType: fkEmpType,
                tin: tin || "",
                pagibig: pagibig || "",
                philhealth: philhealth || "",
                sss: sss || "",
                middlename: middlename
            }

            const resulempDetails = await MyModel.insert(`${tblemployeeDetails}`, empDetails);
            if (resulempDetails == 0) {
                console.log('Something went wrong');
                throw new HttpException(500, 'Something went wrong adding tbluserdetails');
            }
            //TODO insert leave credits
            await this._addEmployeeLeave(ID, fkEmpType);
        }

        const formatted = formatData({ message: 'User was created!', insertId: resultEmp });
        res.status(200).send(formatted);
    }

    _addEmployeeLeave = async (empNo, empType) => {
        console.log('ID : ', empNo);
        console.log('empType : ', empType);

        let empLeave = {
            fkEmpNumber: empNo,
            vlCredit: (empType === 1 || empType === 2) ? parseInt(15) : 0,
            vlBalance: (empType === 1 || empType === 2) ? parseInt(15) : 0,
            vlUsed: 0,
            vlEarned: 0,
            slCredit: (empType === 1 || empType === 2) ? parseInt(15) : 0,
            slBalance: (empType === 1 || empType === 2) ? parseInt(15) : 0,
            slUsed: 0,
            slEarned: 0,
            flCredit: (empType === 1 || empType === 2) ? parseInt(5) : 0,
            flBalance: (empType === 1 || empType === 2) ? parseInt(5) : 0,
            privCredit: (empType === 1 || empType === 2) ? parseInt(3) : 0,
            privBalance: (empType === 1 || empType === 2) ? parseInt(3) : 0,
            spCredit: (empType === 1 || empType === 2) ? parseInt(7) : 0,
            spBalance: (empType === 1 || empType === 2) ? parseInt(7) : 0,
        }
        console.log(empLeave);
        const resulempDetails = await MyModel.insert(`leaves`, empLeave);
        if (resulempDetails == 0) {
            console.log('Something went wrong');
            throw new HttpException(500, 'Something went wrong adding tbluserdetails');
        }
        return true;
    }

    updateEmployee = async (req, res, next) => {
        this.checkValidation(req);

        const tableName = this.tbluserdetails;
        const set = {
            first_name: req.body.first_name,
            last_name: req.body.last_name
        };
        const where = {
            user_id: req.params.id
        };

        const result = await MyModel.update(tableName, set, where);
        if (!result) {
            throw new HttpException(404, 'Something went wrong');
        }

        const { affectedRows, changedRows, info } = result;
        console.log(result);
        const message = !affectedRows ? 'Data not found' :
            affectedRows && changedRows ? 'Data updated successfully' :
                affectedRows && !changedRows ? 'Data was found but already up to date' : "Update failed!";
        res.status(200).send({ message, info });
    }

    updateStatus = async (req, res, next) => {
        const tblemployees = this.tblemployees;

        const set = {
            status: req.body.status,
        };
        const where = {
            count: req.body.count
        };

        console.log(set);
        console.log(where);

        const result = await MyModel.update(tblemployees, set, where);
        if (!result) {
            throw new HttpException(404, 'Something went wrong');
        }

        const { affectedRows, changedRows, info } = result;
        console.log(result);
        const message = !affectedRows ? 'Data not found' :
            affectedRows && changedRows ? 'Data updated successfully' :
                affectedRows && !changedRows ? 'Data was found but already up to date' : "Update failed!";

        const formatted = formatData({ message, info });
        res.status(200).send(formatted);
    }

    updateInfo = async (req, res, next) => {
        const tblemployeeDetails = this.tblemployeeDetails;
        const {
            firstname,
            lastname,
            birthdate,
            address,
            sss,
            pagibig,
            tin,
            philhealth,
            count,
            middlename,
            email
        } = req.body

        const set = {
            firstname: firstname,
            lastname: lastname,
            birthdate: birthdate,
            address: address,
            sss: sss,
            pagibig: pagibig,
            tin: tin,
            philhealth: philhealth,
            middlename: middlename,
            email: email
        };
        const where = {
            count: count
        };

        const result = await MyModel.update(tblemployeeDetails, set, where);
        if (!result) {
            throw new HttpException(404, 'Something went wrong');
        }

        const { affectedRows, changedRows, info } = result;
        console.log(result);
        const message = !affectedRows ? 'Data not found' :
            affectedRows && changedRows ? 'Data updated successfully' :
                affectedRows && !changedRows ? 'Data was found but already up to date' : "Update failed!";

        const formatted = formatData({ message, info });
        res.status(200).send(formatted);
    }

    deleteUser = async (req, res, next) => {
        const tableName = this.tbluserdetails;
        const where = {
            user_detail_id: req.body.user_detail_id,
            user_id: req.params.id
        };


        const result = await MyModel.delete(tableName, where);
        if (!result) {
            throw new HttpException(404, 'Data not found');
        }
        res.status(200).send({ message: 'Data has been deleted' });
    }

    getEmployees = async (req, res, next) => {
        const tblemployees = this.tblemployees;
        const options = {
            select: `
            CONCAT(employeeDetails.firstname,' ', employeeDetails.middlename,' ', employeeDetails.lastname) name,
            employeeDetails.firstname,
            employeeDetails.middlename,
            employeeDetails.lastname,
            employeeDetails.email,
            employees.count,empNumber,employeeType.type,employees.status,birthdate,address,
            roleName,departmentName,sss,tin,pagibig,
            philhealth ,employeeDetails.count as employeeDetailCount,
            employeeDetails.Image`,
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
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    getEmpByStatus = async (req, res, next) => {
        const tblemployees = this.tblemployees;
        const { status, fkEmpType } = req.body
        let _where = {
            "employees.status": status
        }

        if (fkEmpType !== "") {
            _where.fkEmpType = fkEmpType
        }

        const options = {
            select: `
                CONCAT(employeeDetails.firstname,' ', employeeDetails.middlename,' ', employeeDetails.lastname) name,
                employeeDetails.firstname,
                employeeDetails.middlename,
                employeeDetails.lastname,
                employeeDetails.email,
                employees.count,empNumber,employeeType.type,employees.status,birthdate,address,
                roleName,departmentName,sss,tin,pagibig,
                philhealth ,employeeDetails.count as employeeDetailCount,
                employeeDetails.Image`,
            where: _where,
            join: {
                "employeeDetails": "employeeDetails.fkCount = employees.count",
                "Roles": "Roles.count = employeeDetails.fkRole",
                "department": "department.count = Roles.fkDepartment",
                "employeeType": "employeeType.count = employeeDetails.fkEmpType",
            }
        }
        //console.log(options);
        const response = await MyModel.getRows(tblemployees, options);
        if (!response) {
            throw new HttpException(404, 'Employees  not found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    getDepartments = async (req, res, next) => {
        const tbldepartment = this.tbldepartment;
        const options = {
            select: '*',
            where: { status: "Active" }
        }
        const response = await MyModel.getRows(tbldepartment, options);
        if (!response) {
            throw new HttpException(404, 'Departments  not found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    getEmployeeTypes = async (req, res, next) => {
        const tblemployeeType = this.tblemployeeType;
        const options = {
            select: '*',
            where: { status: "Active" }
        }
        const response = await MyModel.getRows(tblemployeeType, options);
        if (!response) {
            throw new HttpException(404, 'EmployeeTypes  not found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    getRoles = async (req, res, next) => {
        const tblRoles = this.tblRoles;
        const options = {
            select: '*',
            where: { status: "Active" }
        }
        const response = await MyModel.getRows(tblRoles, options);
        if (!response) {
            throw new HttpException(404, 'Roles  not found');
        }

        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    checkValidation = (req) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            throw new HttpException(400, 'Validation faild', errors);
        }
    }

    // hash password if it exists
    hashPassword = async (req) => {
        if (req.body.password) {
            req.body.password = await bcrypt.hash(req.body.password, 8);
        }
    }

}


/******************************************************************************
 *                               Export
 ******************************************************************************/
module.exports = new Employee;
