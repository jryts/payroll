const MyModel = require('../../../core/MyModel');
const HttpException = require('../../../utils/HttpException.utils');
const { validationResult } = require('express-validator');
const { generateUserprefix, generateId, uploadFile } = require('../../../utils/common.utils');
const { formatData } = require("../../../utils/settings");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

const mkdirp = require('mkdirp');
const path = require('path');

dotenv.config();

/******************************************************************************
 *                              Employee Controller
 ******************************************************************************/
class Form {


    upload = async (req, res, next) => {
        const {
            Name, fkEmpNUmber
        } = req.body

        let fileData;

        let formdata = {
            name: Name,
            status: "Active",
            fkEmpNUmber: fkEmpNUmber,
        }

        fileData = await MyModel.insert(`forms`, formdata);
        if (fileData == 0) {
            throw new HttpException(500, 'Something went wrong adding files');
        } else {

            let initPath = `./uploads/forms/${fileData}/`;
            let savedbPath = `${fileData}/`;
            const path = await mkdirp.sync(initPath);
            //console.log('path', path);
            let objFiles = {
                fileType: ['jpg', 'jpeg', 'png', 'pdf', 'doc','docx','xls','xlsx', 'msword','vnd.ms-excel','vnd.openxmlformats-officedocument.spreadsheetml.sheet','vnd.openxmlformats-officedocument.wordprocessingml.document'],
                path: path,
                files: req.files,
                size: 100000000,    // BYTES
                callback: function () { return MyModel.delete('forms', { count: fileData }) },
                hasCallback: true
            }

            let uploadRes = await uploadFile(objFiles);
            //console.log('uploadRes', uploadRes);
            if (uploadRes.length === 0) {
                await MyModel.delete('forms', { count: fileData });
                throw new HttpException(401, 'Something went wrong');
            } else {
                let saveToDbImg = [];
                for (let x of uploadRes) {
                    saveToDbImg.push(`${savedbPath}${x}`);
                }
                const set = {
                    //file: JSON.stringify(saveToDbImg)
                    file: saveToDbImg.toString()
                }
                const where = { count: fileData }
                const result = await MyModel.update('forms', set, where);
                if (!result) {
                    throw new HttpException(404, 'Something went wrong');
                }
                const formatted = formatData({ message: 'File uploaded!', insertId: fileData });
                res.status(200).send(formatted);
            }
        }
    }

    getForms = async (req, res, next) => {
        const options = {
            select: '*',
            where: {
                "status": "Active",
            },

        }
        const response = await MyModel.getRows('forms', options);
        if (!response) {
            throw new HttpException(404, 'Forms  not found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    updateStatus = async (req, res, next) => {
        const set = {
            status: req.body.status,
        };
        const where = {
            count: req.body.count
        };
        console.log("req body ", req.body);
        const result = await MyModel.update('forms', set, where);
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


    download1 = async (req, res, next) => {
        res.download(path.join(__dirname, '/../../../../uploads/forms/ids/', '8/1651971613962.pdf'));
    }
    download = async (req, res, next) => {
        // console.log('download called.')
        // console.log(req.query);
        const { file } = req.query;
        //const filePath =path.join(__dirname, '/../../../../uploads/forms/', file);
        const f = file.replace('"', ' ').split('/');
        const filePath =`./uploads/forms/${f[0].toString()}/${f[1].toString()}`;
        //console.log(filePath);
        res.download(filePath);
    }



    checkValidation = (req) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            throw new HttpException(400, 'Validation faild', errors);
        }
    }

}


/******************************************************************************
 *                               Export
 ******************************************************************************/
module.exports = new Form;
