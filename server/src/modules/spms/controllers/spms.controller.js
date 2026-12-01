const MyModel = require('../../../core/MyModel');
const HttpException = require('../../../utils/HttpException.utils');
const { validationResult } = require('express-validator');
const { generateUserprefix, generateId } = require('../../../utils/common.utils');
const { formatData } = require("../../../utils/settings");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

class Spms {
    tblSpms= 'spms';
    tblSpmsTypes='spmsTypes';

    addRating = async (req, res, next) => {
        const tblSpms= this.tblSpms;

        const {
            fkEmpNumber,
            fkType, 
            mfoPap,
            successIndicators,
            actualAccomplishments,
            ratingQ,
            ratingE,
            ratingT,
            remarks,
        } = req.body
        const appliedDate = new Date();
        const wordRate = ["Inactive", "Unsatisfactory", "Satisfactory","Very Satisfactory","Outstanding"];
        let ratingAve = (parseFloat(ratingQ)  + parseFloat(ratingE) + parseFloat(ratingT)) / 3;
        let summaryRating = fkType === 1? parseFloat(ratingAve) * .90 : parseFloat(ratingAve) * .10; //core average total times 90%
        
        let prevRate = 0;
        if(fkType === 2){
            const prevSpms = await this.getfinalRating(fkEmpNumber); 
            if(prevSpms.length > 0){
                prevRate = prevSpms[0].summaryRating == "" ? 0 : parseFloat(prevSpms[0].summaryRating);
            }
            if(prevRate === 0){
                throw new HttpException(500, 'Your previous spms application must be approved first before adding new spms.');
            }
        }
        let finalRating = prevRate + summaryRating; 
        let finalWordRating = wordRate[parseInt(finalRating) - 1]; 
        //final rating will be recalculated when saving 2nd entry

        let applicationData = {
            fkEmpNumber: fkEmpNumber,
            fkType: fkType,
            mfoPap: mfoPap,
            successIndicators: successIndicators,
            actualAccomplishments: actualAccomplishments,
            ratingQ: ratingQ,
            ratingE: ratingE,
            ratingT: ratingT,
            ratingAve: ratingAve,
            remarks: remarks,
            summaryRating: summaryRating,
            finalRating: finalRating,
            finalWordRating: finalWordRating,
            appliedDate: appliedDate,
            fkStatus: 1,
        }

        //this.checkValidation(req);
        //console.log("Spms types query options", applicationData);
        const result = await MyModel.insert(`${tblSpms}`, applicationData);
        if (result == 0) {
            throw new HttpException(500, 'Something went wrong adding spms');
        }
        //update final ratings
        const update = await this.updatefinalRating(fkEmpNumber, finalRating, finalWordRating);


        const formatted = formatData({ message: 'Spms Rating was created!', insertId: result });
        res.status(200).send(formatted);
    }
    getSpmsTypes = async (req, res, next) => {
        const tblSpmsTypes = this.tblSpmsTypes;
        const options = {
            select: '*',
            where: { status: "Active" }
        }
        //console.log("Spms types query options", options);
        const response = await MyModel.getRows(tblSpmsTypes, options);
        //console.log("Spms response", response);
        if (!response) {
            throw new HttpException(404, 'EmployeeTypes  not found');
        }
        const formatted = formatData(response);
        //console.log("Spms formatted", formatted);
        res.status(200).send(formatted);
    }

    getMySpms = async (req, res, next) => {
        const { fkEmpNumber } = req.body;

        const options = {
            select: `spms.*, spmsStatus.statusName, spmsTypes.typeName,
                    CONCAT(employeeDetails.firstname,' ', employeeDetails.middlename,' ', employeeDetails.lastname) empName`,
            join:{
                "spmsStatus": "spmsStatus.count = spms.fkStatus",
                "spmsTypes": "spmsTypes.count = spms.fkType",
                "employees": "employees.empNumber = spms.fkEmpNumber",
                "employeeDetails": "employeeDetails.fkCount = employees.count",

            },
            where: {
                "fkEmpNumber": fkEmpNumber,
                "fkStatus !=": 6
            },
            order: "appliedDate Desc"
        
        }
        console.log(options);
        const response = await MyModel.getRows(this.tblSpms, options);
        if (!response) {
            throw new HttpException(404, 'Spms  not found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }
    getSpms = async (req, res, next) => {
        const { fkEmpNumber, role } = req.body;

        let _where = {  "fkStatus !=": 5,"fkStatus !=": 6 }
        
        if(role ==="President") {
            _where = {
                "fkStatus !=": 1,
                "fkStatus !=": 5,
                "fkStatus !=": 6
            }
        }
        const options = {
            select: `spms.*, spmsStatus.statusName, spmsTypes.typeName,
                    CONCAT(employeeDetails.firstname,' ', employeeDetails.middlename,' ', employeeDetails.lastname) empName`,
            join:{
                "spmsStatus": "spmsStatus.count = spms.fkStatus",
                "spmsTypes": "spmsTypes.count = spms.fkType",
                "employees": "employees.empNumber = spms.fkEmpNumber",
                "employeeDetails": "employeeDetails.fkCount = employees.count",

            },
            where: _where,
            order: "appliedDate Desc"
        }
        if(fkEmpNumber !== ""){
            options.where = { "fkEmpNumber": fkEmpNumber }
        }
        console.log(options);
        
        const response = await MyModel.getRows(this.tblSpms, options);
        console.log("response",response);
        if (!response) {
            throw new HttpException(404, 'Spms  not found');
        }
        const formatted = formatData(response);
        res.status(200).send(formatted);
    }

    updateInfo = async (req, res, next) => {
        const {
            count,
            fkType,
            ratingQ,
            ratingE,
            ratingT,
            remarks,
        } = req.body

        const wordRate = ["Inactive", "Unsatisfactory", "Satisfactory","Very Satisfactory","Outstanding"];
        let ratingAve = (parseFloat(ratingQ)  + parseFloat(ratingE) + parseFloat(ratingT)) / 3;
        let summaryRating = fkType === 1? parseFloat(ratingAve) * .90 : parseFloat(ratingAve) * .10; //core average total times 90%
        
        let prevRate = 0;
        if(fkType === 2){
            const prevSpms = await this.getfinalRating(fkEmpNumber); 
            if(prevSpms.length > 0){
                prevRate = prevSpms[0].summaryRating == "" ? 0 : parseFloat(prevSpms[0].summaryRating);
            }
        }
        let finalRating = prevRate + summaryRating; 
        let finalWordRating = wordRate[parseInt(finalRating) - 1]; 
        //final rating will be recalculated when saving 2nd entry

        let set = {
            ratingQ: ratingQ,
            ratingE: ratingE,
            ratingT: ratingT,
            ratingAve: ratingAve,
            remarks: remarks,
            summaryRating: summaryRating,
            finalRating: finalRating,
            finalWordRating: finalWordRating,
        }
        const where = {
            count: count
        };

        const result = await MyModel.update(this.tblSpms, set, where);
        console.log('result: ',result);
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

        const result = await MyModel.update('spms', set, where);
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

    getfinalRating = async (empNumber) => {
        let year = new Date().getFullYear().toString();
        const startDate = year+"0101";
        const endDate = year+"1231";
        const options = {
            select: `summaryRating`,
            where: {
                "fkStatus": 3,
                "fkEmpNumber": empNumber,
                "appliedDate >=":startDate,
                "appliedDate <=":endDate,
            },
        
        }
        console.log(options);
        const response = await MyModel.getRows("spms", options);
        console.log(response);

        if (!response) {
            throw new HttpException(404, 'Spms  not found');
        }
        return response;
    }
    updatefinalRating = async (empNumber, finalRating, finalWordRating) => {
        console.log("updating final rating")
        let year = new Date().getFullYear().toString();
        const startDate = year+"0101";
        const endDate = year+"1231";
        let set = {
            finalRating: finalRating,
            finalWordRating: finalWordRating,
        }
        const where = {
                "fkEmpNumber": empNumber,
                "appliedDate >=":startDate,
                "appliedDate <=":endDate,
            };
            console.log('update set: ',set);
            console.log('update where: ',where);
        const result = await MyModel.update(this.tblSpms, set, where);
        console.log('update result: ',result);
        if (!result) {
            throw new HttpException(404, 'Something went wrong');
        }
     
        return result;
    }

}


module.exports = new Spms;
