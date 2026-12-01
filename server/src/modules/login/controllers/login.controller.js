const MyModel = require('../../../core/MyModel');
const HttpException = require('../../../utils/HttpException.utils');
const { validationResult } = require('express-validator');
const { sendEmail } = require('../../../utils/common.utils');
const { formatData } = require("../../../utils/settings");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

/******************************************************************************
 *                              User Controller
 ******************************************************************************/
class Login {
    tblAdmin = 'employees';
    tblAdminDetails = '';
    tbleEmployee = '';
    tbleEmployeeDetails = "";

    test = async (req, res, next) => {
        res.status(200).send({ "123": "asd22" });
    }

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

    adminLogin = async (req, res, next) => {

        console.log("validating...");
        this.checkValidation(req);
        const { username, password: pass } = req.body;
        const tableName = this.tblAdmin;
        const options = {
            select: 'employees.count as loggedinId,username,password,department.departmentName,Roles.roleName,employeeDetails.firstname,employeeDetails.lastname,employeeDetails.Image',
            where: {
                "username": username,
                "employees.status": "Active"
            },
            join: {
                "employeeDetails": "employeeDetails.fkCount=employees.count",
                "Roles": "Roles.count = employeeDetails.fkRole",
                "department": "department.count = Roles.fkDepartment"

            }
        }

        console.log("login admin", options);
        const admin = await MyModel.getRows(tableName, options);

        if (admin.length === 0) {
            throw new HttpException(401, ['Incorrect username!']);
        }

        const isMatch = await bcrypt.compare(pass, admin[0].password);

        if (!isMatch) {
            throw new HttpException(401, ['Incorrect password!']);
        }


        const secretKey = process.env.SECRET_JWT || "";
        const token = jwt.sign({ user_id: admin[0].loggedinId.toString() }, secretKey, {
            expiresIn: '24h'
        });


        const { password, ...userWithoutPassword } = admin[0];

        const response = formatData({ ...userWithoutPassword, token })
        res.status(200).send(response);
    };

    userLogin = async (req, res, next) => {
        // get request data
        const {
            type,
            email,
            idToken,
            password: pass,
        } = req.body;
        // Skip password if type is googleAuth or facebookAuth and idToken is not empty
        const skipPass = (type === 'googleAuth' || type === 'facebookAuth') && idToken;

        // check validation if not skip password
        if (!skipPass) this.checkValidation(req);
        const tableName = this.tableName;
        const options = {
            select: 'users.user_id,email,first_name,last_name,password,account_type',
            where: { "email": email },
            join: { "user_details": "user_details.user_id = users.user_id" }
        }

        const user = await MyModel.getRows(tableName, options);
        if (user.length === 0) {
            throw new HttpException(401, { errors: [{ msg: 'Incorrect email!' }] });
        }
        const account = JSON.parse(JSON.stringify(user));
        // do not compare if skip password
        if (!skipPass) {
            const isMatch = await bcrypt.compare(pass, account[0].password);

            if (!isMatch) { // check if skip password 
                throw new HttpException(401, { errors: [{ msg: 'Incorrect password!' }] });
            }
        }

        const secretKey = process.env.SECRET_JWT || "";
        const token = jwt.sign({ user_id: account[0].user_id.toString() }, secretKey, {
            expiresIn: '24h'
        });

        await MyModel.update(tableName, { token: token }, { user_id: account[0].user_id });

        const task_ = await MyModel.getRows('taskplanner', { select: "*", where: { "userid": account[0].user_id } });
        const task = JSON.parse(JSON.stringify(task_));

        const notes_ = await MyModel.getRows('notes', { select: "topic_id,content,date_added,title,user_id", where: { "user_id": account[0].user_id } });
        const notes = JSON.parse(JSON.stringify(notes_));

        const pomodoro_ = await MyModel.getRows('pomodorologs', { select: "date,longBreak,longBreakSettings,rounds,setting_rounds,setting_session,shortBreak,shortBreakSettings,todayRounds,user_id", where: { "user_id": account[0].user_id } });
        const pomodoro = JSON.parse(JSON.stringify(pomodoro_));

        const { password, ...userWithoutPassword } = account[0];
        res.status(200).send({ ...userWithoutPassword, task, token, notes, pomodoro });
    }

    create = async (req, res, next) => {
        this.checkValidation(req);
        await this.hashPassword(req);
        //   const { confirm_password, ...restOfUpdates } = req.body;
        let usersData = {
            password: req.body.password,
            email: req.body.email,
            status: 1,
            account_type: 'Basic'
        }

        const resultUser = await MyModel.insert(`${this.tableName}`, usersData);
        if (resultUser == 0) {
            console.log('Something went wrong');
            throw new HttpException(500, 'Something went wrong adding users');
        } else {
            let usersDetails = {
                first_name: req.body.first_name,
                last_name: req.body.last_name,
                user_id: resultUser
            }

            const resulUdetails = await MyModel.insert(`${this.tbluserdetails}`, usersDetails);
            if (resulUdetails == 0) {
                console.log('Something went wrong');
                throw new HttpException(500, 'Something went wrong adding tbluserdetails');
            }
        }

        res.status(201).send({ message: 'User was created!', insertId: resultUser });
    }

    updateUser = async (req, res, next) => {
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

    getUser = async (req, res, next) => {
        const tableName = this.tableName;
        const where = {
            user_id: req.params.id
        };
        // console.log(where);
        const options = {
            select: 'users.user_id,email,first_name,last_name',
            // where    : {"email" : 'test@gmmail.com'},
            //  where_in   : {
            //         "col"   : 'user_detail_id',
            //         "value" : [12,19]
            //  },
            //   where_not_in   : {
            //         "col"   : 'user_detail_id',
            //         "value" : [12,19,20]
            //  },
            // or_where : {
            //     first_name :"first",
            //     last_name  :"last"
            // },
            // order    : ' user_id DESC ', // PUT  COMMA SEPARTOR INSIDE STRING IF 2 COLUMNS
            // group       : 'first_name,last_name', // PUT  COMMA SEPARTOR INSIDE STRING IF 2 COLUMNS
            // limit       : '5,35',
            join: { "user_details": "user_details.user_id = users.user_id" }
        }

        const user = await MyModel.getRows(tableName, options);
        if (!user) {
            throw new HttpException(404, 'User not found');
        }

        const users = JSON.parse(JSON.stringify(user));
        res.status(200).send({ data: users });

    }

    checkValidation = (req) => {
        const errors = validationResult(req)
        console.log(errors);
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


    //  USED FOR  FORGOT PASS   BOT ADMIN AND  MOBILE APP
    verifyEmail = async (req, res, next) => {
        this.checkValidation(req);
        const tableName = 'employeeDetails';
        const options = {
            select: 'email,fkCount',
            where: { "email": req.body.email },
        }
        //console.log(options);
        const user = await MyModel.getRows(tableName, options);
        if (user.length == 0) {
            throw new HttpException(404, 'Email not found', { errors: [{ msg: 'Email not found' }] });
        }
        const _users = JSON.parse(JSON.stringify(user));
        const _users_ = _users[0];
        let code = await this.forgotpasscode();
        const result = await MyModel.update(tableName, { forgotpasscode: code }, { fkCount: _users[0].fkCount });
        let params = {
            title: "Password Recovery",
            content: `Your recovery code is: <b> ${code}</b> `,
            to: req.body.email,
            subject: "Forgot Password",
            isTXT: false
        }
        sendEmail(params);

        if (!result) {
            throw new HttpException(404, 'Something went wrong');
        }
        const { affectedRows, changedRows, info } = result;
        const message = !affectedRows ? 'Data not found' :
            affectedRows && changedRows ? 'Data updated successfully' :
                affectedRows && !changedRows ? 'Data was found but already up to date' : "Update failed!";
        res.status(200).send({ message, info, _users_ });
    }


    updatePass = async (req, res, next) => {
        this.checkValidation(req);
        await this.hashPassword(req);
        const tableName = 'employeeDetails';

        const options = {
            select: 'forgotpasscode,fkCount',
            where: { 'fkCount': req.body.user_id, 'forgotpasscode': req.body.forgotpasscode },
        }
        const user = await MyModel.getRows(tableName, options);
        if (user.length == 0) {
            throw new HttpException(404, 'Invalid Code', { errors: [{ msg: 'Verification Code already expired/used, If you forgot new password, redo the process' }] });
        }

        const result = await MyModel.update('employees', { password: req.body.password }, { count: req.body.user_id });
        if (!result) {
            throw new HttpException(404, 'Something went wrong');
        }
        await MyModel.update(tableName, { forgotpasscode: null }, { fkCount: req.body.user_id });
        const { affectedRows, changedRows, info } = result;
        const message = !affectedRows ? 'Data not found' :
            affectedRows && changedRows ? 'Data updated successfully' :
                affectedRows && !changedRows ? 'Data was found but already up to date' : "Update failed!";
        res.status(200).send({ message, info });
    }

    verifyCode = async (req, res, next) => {
        this.checkValidation(req);

        const tableName = 'employeeDetails';
        const options = {
            select: 'forgotpasscode,fkCount',
            where: { "email": req.body.email, 'fkCount': req.body.user_id, 'forgotpasscode': req.body.code },
        }
        const user = await MyModel.getRows(tableName, options);
        if (user.length == 0) {
            throw new HttpException(404, 'Invalid Code', { errors: [{ msg: 'Invalid Code' }] });
        }
        const _users = JSON.parse(JSON.stringify(user));
        const _users_ = _users[0];
        res.status(200).send({ _users_ });
    }


    forgotpasscode = async () => {
        let code = new Date().getTime().toString().slice(-6);
        let shuffle = [...code];
        // Defining function returning random value from i to N
        const getRandomValue = (i, N) => Math.floor(Math.random() * (N - i) + i);
        // Shuffle a pair of two elements at random position j (Fisher-Yates)
        shuffle.forEach((elem, i, arr, j = getRandomValue(i, arr.length)) => [arr[i], arr[j]] = [arr[j], arr[i]]);
        // Transforming array to string
        shuffle = shuffle.join('');
        return shuffle;
    }
}


/******************************************************************************
 *                               Export
 ******************************************************************************/
module.exports = new Login;
