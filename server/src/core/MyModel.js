const { query, bulkQuery } = require('../db/db-connection');
const datetime = require('node-datetime');
const mkdirp = require('mkdirp');
const { multipleColumnSet, multipleColumnInsert, multipleColumnWhere, multipleColumnJoin, multipleColumnORWhere } = require('../utils/common.utils');

class MyModel {

    insert = async (tableName, body) => {
        const { columnKeys, columnInsert, values } = multipleColumnInsert(body)
        const sql = `INSERT INTO ${tableName}  (${columnKeys}) VALUES (${columnInsert})`;
        const result = await query(sql, values);
        const insertId = result ? result.insertId : 0;
        return insertId;
    }

    bulkinsert = async (tableName,columns, body) => {
        const { columnKeys, columnInsert,values } = multipleColumnInsert(columns)
        const sql = `INSERT INTO ${tableName}  (${columnKeys}) VALUES ?`;
        const result = await bulkQuery(sql,body);
        return {
            insertId: result.insertId ,
            affectedRows: result.affectedRows
        };
    }

    update = async (tableName, set, where) => {
        const { columnSet, columnSetValues } = multipleColumnSet(set)
        const { columnWhere, columnWhereValues } = multipleColumnWhere(where)
        const sql = `UPDATE ${tableName} SET ${columnSet} WHERE ${columnWhere}`;
        const result = await query(sql, [...columnSetValues, ...columnWhereValues]);
        return result;
    }

    // bulkUpdate = async (tableName,columns, body) => {
    //     const { columnKeys, columnInsert,values } = multipleColumnInsert(columns)
    //     const sql = `INSERT INTO ${tableName}  (${columnKeys}) VALUES ?`;
    //     const result = await bulkQuery(sql,body);
    //     return {
    //         insertId: result.insertId ,
    //         affectedRows: result.affectedRows
    //     };
    // }

    delete = async (tableName, where) => {
        const { columnWhere, columnWhereValues } = multipleColumnWhere(where)
        const sql = `DELETE FROM ${tableName} WHERE ${columnWhere}`;
        const result = await query(sql, [...columnWhereValues]);
        const affectedRows = result ? result.affectedRows : 0;
        return affectedRows;
    }

    getRows = async (tableName, options = {}) => {
        let values = [];
        let sql = (options.select !== undefined && options.select !== "" && options.select !== null) ? `SELECT  ${options.select} ` : `SELECT  * `;
        sql += `FROM ${tableName}`;

        if (this.isObject(options.join)) {
            const { columnJoin } = multipleColumnJoin(options.join)
            sql += `  ${columnJoin} `;
        }

        if (this.isObject(options.where)) {
            const { columnWhereValues, columnWhere } = multipleColumnWhere(options.where);
            values = [...values, ...columnWhereValues];
            sql += ` WHERE ${columnWhere}`;
        }

        if (this.isObject(options.or_where)) {
            const { columnORSetValues, columnORSet } = multipleColumnORWhere(options.or_where);
            values = [...values, ...columnORSetValues];
            sql += ` ${columnORSet}`;
        }

        if (this.isObject(options.where_in)) {
            sql += ` WHERE ${options.where_in.col} IN (${options.where_in.value})`;
        }

        if (this.isObject(options.where_not_in)) {
            sql += ` WHERE ${options.where_not_in.col} NOT IN (${options.where_not_in.value})`;
        }

        if (options.group !== undefined && options.group !== "") {
            sql += ` GROUP BY ${options.group}`
        }

        if (options.order !== undefined && options.order !== "") {
            sql += ` ORDER BY ${options.order}`
        }

        if (options.limit !== undefined && options.limit !== "") {
            sql += ` LIMIT  ${options.limit}`
        }

        return await query(sql, [...values]);
    }

    isObject = (data) => {
        if (typeof data !== 'object' && data === undefined) {
            return false;
        }

        if (Object.keys(data).length === 0) {
            return false;
        }
        return true;
    }

    makeDirectory = (path) => {
        var dt = datetime.create();
        var date_uploaded = dt.format('Y/m/d');
        let combinedPath = path + date_uploaded + "/";
        const made = mkdirp.sync(combinedPath);

        return combinedPath;
    }

    getRandomFileName = () => {
        var timestamp = new Date().toISOString().replace(/[-:.]/g, "");
        var random = ("" + Math.random()).substring(2, 8);
        var random_number = timestamp + random;
        return random_number;
    }

    generateCode = (length = 20) => {
        const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
        var result = '';
        for (var i = length; i > 0; --i) result += chars[Math.floor(Math.random() * chars.length)];
        return result;
    }
}



module.exports = new MyModel;