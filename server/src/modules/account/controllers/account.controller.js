const MyModel = require('../../../core/MyModel');
const HttpException = require('../../../utils/HttpException.utils');
const { validationResult } = require('express-validator');
const { formatData } = require("../../../utils/settings");
const { generateUserprefix, generateId, uploadFile } = require('../../../utils/common.utils');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const shortid = require('shortid');
const fs = require('fs');

const mkdirp = require('mkdirp');
const path = require('path');
dotenv.config();

/******************************************************************************
 *                              User Controller
 ******************************************************************************/
class Account {
    tblemployees = 'employees';
    tblemployeeDetails = 'employeeDetails';

    updateAccount = async (req, res, next) => {
        const fkCount = req.body.fkCount
        console.log(req.body);
        this.checkValidation(req);
        console.log("body was validated");

        const where = {
            fkCount: fkCount
        }

        const set = {
            birthdate: req.body.birthdate,
            firstname: req.body.firstname,
            lastname: req.body.lastname,
            pagibig: req.body.pagibig,
            philhealth: req.body.philhealth,
            sss: req.body.sss,
            tin: req.body.tin,
            address: req.body.address,
            email: req.body.email,
            middlename: req.body.middlename
        }


        if (req.files !== null) {
            let initPath = `./uploads/profiles/ids/${fkCount}/`
            let savedbPath = `${fkCount}/`;
            let _path;
            if (fs.existsSync(initPath)) {
                _path = initPath;
            } else {
                _path = await mkdirp.sync(initPath);
            }
            let objFiles = {
                fileType: ['jpg', 'jpeg', 'png'],
                path: _path,
                files: req.files,
                size: 100000000,    // BYTES
                callback: function () { },
                hasCallback: false
            }
            let uploadRes = await uploadFile(objFiles);
            console.log("uploadRes", uploadRes);

            if (uploadRes.length === 0) {
                throw new HttpException(401, 'Something went wrong adding of profile image');
            } else {
                let saveToDbImg = [];
                for (let x of uploadRes) {
                    saveToDbImg.push(`${savedbPath}${x}`);
                }
                set.Image = JSON.stringify(saveToDbImg)
            }
        }

        const result = await MyModel.update(this.tblemployeeDetails, set, where);
        if (!result) {
            throw new HttpException(404, 'Something went wrong');
        }

        const { affectedRows, changedRows, info } = result;
        const message = !affectedRows ? 'Data not found' :
            affectedRows && changedRows ? 'Data updated successfully' :
                affectedRows && !changedRows ? 'Data was found but already up to date' : "Update failed!";

        const formatted = formatData({ message, info });
        res.status(200).send(formatted);
    }

    resetUsername = async (req, res, next) => {
        const { Username, id } = req.body;
        this.checkValidation(req);

        const Checkemployees = await MyModel.getRows('employees', { select: "username", where: { count: id } });

        const result = await MyModel.update('employees', { username: Username, empNumber: Username }, { count: id });

        if (!result) {
            throw new HttpException(404, 'Something went wrong');
        }

        await MyModel.update('leaveMonthly', { fkEmpNo: Username }, { fkEmpNo: Checkemployees[0].username });
        await MyModel.update('leaves', { fkEmpNumber: Username }, { fkEmpNumber: Checkemployees[0].username });

        const { affectedRows, changedRows, info } = result;
        const message = !affectedRows ? 'Data not found' :
            affectedRows && changedRows ? 'Data updated successfully' :
                affectedRows && !changedRows ? 'Data was found but already up to date' : "Update failed!";


        const formatted = formatData({ message, info });
        res.status(200).send(formatted);
    }

    resetPassword = async (req, res, next) => {
        const { CurrentPassword: pass } = req.body;
        this.checkValidation(req);
        await this.hashPassword(req);

        const options = {
            select: 'password',
            where: { 'count': req.body.id },
        }
        const user = await MyModel.getRows('employees', options);
        if (user.length == 0) {
            throw new HttpException(404, 'Something went wrong');
        }

        const { password } = user[0];
        const isMatch = await bcrypt.compare(pass, password);
        if (!isMatch) {
            throw new HttpException(401, ['Incorrect password!']);
        }
        const result = await MyModel.update('employees',
            {
                password: req.body.NewPassword
            },
            {
                count: req.body.id
            }
        );
        if (!result) {
            throw new HttpException(404, 'Something went wrong');
        }
        const { affectedRows, changedRows, info } = result;
        const message = !affectedRows ? 'Data not found' :
            affectedRows && changedRows ? 'Data updated successfully' :
                affectedRows && !changedRows ? 'Data was found but already up to date' : "Update failed!";


        const formatted = formatData({ message, info });
        res.status(200).send(formatted);
    }


    getAccount = async (req, res, next) => {
        const tblemployees = this.tblemployees;
        const options = {
            select: '*',
            join: { "employeeDetails": "employeeDetails.fkCount = employees.count" },
            where: {
                "employees.count": req.params.id
            }
        }

        const user = await MyModel.getRows(tblemployees, options);

        if (!user) {
            throw new HttpException(404, 'User not found');
        }

        const { password, ...withoutPass } = user[0];
        const formatted = formatData(withoutPass);
        res.status(200).send(formatted);

    }

    checkValidation = (req) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            //console.log(errors);
            throw new HttpException(400, 'Validation failed', errors);
        }
    }

    // hash password if it exists
    hashPassword = async (req) => {
        if (req.body.NewPassword) {
            req.body.NewPassword = await bcrypt.hash(req.body.NewPassword, 8);
        }
    }
}



/******************************************************************************
 *                               Export
 ******************************************************************************/
module.exports = new Account;