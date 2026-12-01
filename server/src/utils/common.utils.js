const path = require('path');
const HttpException = require("./HttpException.utils");
const { mailtemplate } = require("./mailtemplate");
var nodemailer = require('nodemailer');

exports.getPlaceholderStringForArray = (arr) => {
    if (!Array.isArray(arr)) {
        throw new Error('Invalid input');
    }

    // if is array, we'll clone the arr 
    // and fill the new array with placeholders
    const placeholders = [...arr];
    return placeholders.fill('?').join(', ').trim();
}


exports.multipleColumnSet = (object) => {
    if (typeof object !== 'object') {
        throw new Error('Invalid input');
    }

    const keys = Object.keys(object);
    const columnSetValues = Object.values(object);

    columnSet = keys.map(key => `${key} = ?`).join(', ');
    return {
        columnSet,
        columnSetValues
    }
}

exports.multipleColumnORWhere = (object) => {
    if (typeof object !== 'object') {
        throw new Error('Invalid input');
    }

    const keys = Object.keys(object);
    const columnORSetValues = Object.values(object);

    columnORSet = keys.map((key, idx) => (idx === 0) ? `WHERE ${key} = ?` : ` OR  ${key} = ?`).join(' ')
    return {
        columnORSet,
        columnORSetValues
    }
}

exports.multipleColumnWhere_old = (object) => {
    if (typeof object !== 'object') {
        throw new Error('Invalid input');
    }

    const keys = Object.keys(object);
    const columnWhereValues = Object.values(object);
    columnWhere = keys.map(key => {
        let k = key;
        if (key.includes('<>') || key.includes('!=')) {
            k = k.replace('<>', '');
            k = k.replace('!=', '');
            return ` ${k} !=?`;
        } else {
            return ` ${k} =?`;
        }
    }).join(' AND ');

    // columnWhere = keys.map(key => `${key} != ?`).join(' AND ');

    return {
        columnWhere,
        columnWhereValues
    }
}
exports.multipleColumnWhere = (object) => {
    if (typeof object !== 'object') {
        throw new Error('Invalid input');
    }

    const keys = Object.keys(object);
    const columnWhereValues = Object.values(object);
    columnWhere = keys.map(key => {
        let k = key;
        if (key.includes('<>') || key.includes('!=')) {
            k = k.replace('<>', '');
            k = k.replace('!=', '');
            return ` ${k} !=?`;
        } else if (key.includes('>=')) {
            k = k.replace('>=', '');
            return ` ${k} >=?`;
        } else if (key.includes('>')) {
            k = k.replace('>', '');
            return ` ${k} >?`;
        } else if (key.includes('<=')) {
            k = k.replace('<=', '');
            return ` ${k} <=?`;
        } else {
            return ` ${k} =?`;
        }
    }).join(' AND ');

    // columnWhere = keys.map(key => `${key} != ?`).join(' AND ');

    return {
        columnWhere,
        columnWhereValues
    }
}


exports.multipleColumnJoin = (object) => {
    if (typeof object !== 'object') {
        throw new Error('Invalid input');
    }
    const keys = Object.keys(object);
    columnJoin = keys.map(key => ` JOIN ${key} on ${object[key]}`).join(' ')
    return {
        columnJoin
    }
}

exports.multipleColumnInsert = (object) => {
    if (typeof object !== 'object') {
        throw new Error('Invalid input');
    }

    const keys = Object.keys(object);
    const values = Object.values(object);

    columnKeys = keys.map(key => `${key}`).join(', ');
    columnInsert = keys.map(key => `?`).join(', ');

    return {
        columnKeys,
        columnInsert,
        values
    }
}


exports.errMsgs = (file, parsms) => {
    return {
        fileName: file.name,
        mimetype: file.mimetype,
        size: file.size,
        msg: `File ${file.name} is ${parsms}`
    }

}

const validateFiles = (objFiles) => {
    let err = [];
    const acceptedFileType = objFiles.fileType;
    const acceptedFileSize = objFiles.size;

    //console.log("objFiles",objFiles);
    //console.log("objFiles.files.file",objFiles.files.file);

    if (Array.isArray(objFiles.files.file)) {
        for (let x of objFiles.files.file) {
            const mime = x.mimetype.split("/");
            if (!acceptedFileType.includes(mime[1])) {
                const _errMsgs = this.errMsgs(x, `invalid, file type accepted: ${acceptedFileType.join('|')}`);
                err.push(_errMsgs);
            }

            if (acceptedFileSize < x.size) {
                const _acceptedFileSize = bytesToSize(acceptedFileSize, 0);
                const _eneteredFileSize = bytesToSize(x.size, 0);
                const _errMsgs = this.errMsgs(x, `invalid. File size accepted : ${_acceptedFileSize}. ${x.name} is ${_eneteredFileSize}`);
                err.push(_errMsgs);
            }
        }
    } else {
        //console.log("objFiles",objFiles);
        const mime = objFiles.files.file.mimetype.split("/");
        const size = objFiles.files.file.size;
        const x = objFiles.files.file;
        // console.log("acceptedFileType",acceptedFileType);
        // console.log("mime[1]",mime[1]);
        if (!acceptedFileType.includes(mime[1])) {
            const _errMsgs = this.errMsgs(x, `invalid. File type: accepted : ${acceptedFileType.join('|')}`);
            err.push(_errMsgs);
        }

        if (acceptedFileSize < size) {
            const _acceptedFileSize = bytesToSize(acceptedFileSize, 0);
            const _eneteredFileSize = bytesToSize(size, 0);
            const _errMsgs = this.errMsgs(x, `invalid. File size accepted : ${_acceptedFileSize}. ${x.name} is ${_eneteredFileSize}`);
            err.push(_errMsgs);
        }

        //console.log("err",err);
    }

    return err;
}

const makeFileName = () => {
    return new Date().getTime();
}


exports.uploadFile = (objFiles) => {
    let err = validateFiles(objFiles);
    //console.log("err", err);
    if (err.length > 0) {
        if (objFiles.hasCallback) {
            objFiles.callback();
        }
        throw new HttpException(401, 'Upload failed', { errors: err });
    }
    let fileName = [];
    return new Promise((resolve) => {
        const initPath = objFiles.path;
        //console.log(objFiles);
        if (Array.isArray(objFiles.files.file)) {
            objFiles.files.file.forEach((item, index) => {
                const ext = item.mimetype.split("/")[1];
                let fileExt = ext;
                console.log("item.mimetype",item.mimetype);
                console.log("fileExt",fileExt);
                switch(ext){
                    case 'msword':
                        fileExt = "doc";
                        break;
                    case 'ms-excel':
                        fileExt = "xls";
                        break;
                    case 'vnd.ms-excel':
                        fileExt = "xls";
                        break;
                    case 'vnd.openxmlformats-officedocument.spreadsheetml.sheet':
                        fileExt = "xlsx";
                        break;
                    case 'vnd.openxmlformats-officedocument.wordprocessingml.document':
                        fileExt = "docx";
                        break;
                        
                }
                const initFileName = `${makeFileName()}${index}.${fileExt}`;
                const _path = `${path.resolve(initPath + '/' + initFileName)}` // path
                fileName.push(initFileName);
                item.mv(_path, function (err) {
                    if (err) {
                        throw new HttpException(401, err);
                    }
                });
            });

        } else {
            const item = objFiles.files.file;
            //console.log("item.mimetype",item.mimetype);
            const ext = item.mimetype.split("/")[1];
            let fileExt = ext;
            console.log("fileExt",fileExt);
            switch(ext){
                case 'msword':
                    fileExt = "doc";
                    break;
                case 'ms-excel':
                    fileExt = "xls";
                    break;
                case 'vnd.ms-excel':
                    fileExt = "xls";
                    break;
                case 'vnd.openxmlformats-officedocument.spreadsheetml.sheet':
                    fileExt = "xlsx";
                    break;
                case 'vnd.openxmlformats-officedocument.wordprocessingml.document':
                    fileExt = "docx";
                    break;
                    
            }
            const initFileName = `${makeFileName()}.${fileExt}`;
            const _path = `${path.resolve(initPath + '/' + initFileName)}` // path
            fileName.push(initFileName);
            item.mv(_path, function (err) {
                if (err) {
                    throw new HttpException(401, err);
                }
            });
        }
        resolve(fileName);
    });
}

const bytesToSize = (bytes, precision) => {
    var kilobyte = 1024;
    var megabyte = kilobyte * 1024;
    var gigabyte = megabyte * 1024;
    var terabyte = gigabyte * 1024;

    if ((bytes >= 0) && (bytes < kilobyte)) {
        return bytes + ' B';

    } else if ((bytes >= kilobyte) && (bytes < megabyte)) {
        return (bytes / kilobyte).toFixed(precision) + ' KB';

    } else if ((bytes >= megabyte) && (bytes < gigabyte)) {
        return (bytes / megabyte).toFixed(precision) + ' MB';

    } else if ((bytes >= gigabyte) && (bytes < terabyte)) {
        return (bytes / gigabyte).toFixed(precision) + ' GB';

    } else if (bytes >= terabyte) {
        return (bytes / terabyte).toFixed(precision) + ' TB';

    } else {
        return bytes + ' B';
    }
}



exports.sendEmail = async (params) => {
    let testAccount = await nodemailer.createTestAccount();

    let transporter = nodemailer.createTransport({
        //host: "smtp.ethereal.email", //"smtp.gmail.com", //"pop3.ethereal.email", //"smtp.gmail.com",   ///pop3.ethereal.email
        //port: 587, //995, //
        //secure: false, // true for 465, false for other ports
        service: "hotmail",
        auth: {
            user: "bcc_hrsystem@outlook.com", // testAccount.user, // generated ethereal user
            pass: "p@ssw0rd***123", // testAccount.pass, // generated ethereal password
        },
    });

    //console.log("transporter", transporter);
    let obj = {
        from:  'bcc_hrsystem@outlook.com', //'canatamonaliza@gmail.com', //
        to: params.to,
        subject: params.subject,
    }
    if (params.isTXT) {
        obj.text = params.content;
    } else {
        obj.html = mailtemplate(params);
    }

    let info = await transporter.sendMail(obj);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    console.log(info);
}



exports.generateUserprefix = async () => {
    var date = new Date();
    var year = date.getFullYear().toString().slice(-2);
    var month = ("0" + (date.getMonth() + 1)).slice(-2);
    return year + month + "-";
}

exports.generateBorrowerprefix = async () => {
    var date = new Date();
    var year = date.getFullYear().toString().slice(-2);
    var month = ("0" + (date.getMonth() + 1)).slice(-2);
    return year + month + "-";
}


exports.generateId = async (prefix, n) => {
    return prefix + (Math.floor(Math.random() * 10000) + 10000).toString().substring(1);
}