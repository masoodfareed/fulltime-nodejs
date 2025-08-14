const mysql = require('mysql2');

// create a connection pool

const pool = mysql.createPool(
    {
        host:'localhost',
        user:'root',
        password:'admin',
        database:'lms',
        waitForConnections:true,
        connectionLimit:10,
        queueLimit:0
    }
)

const promisePool = pool.promise();

module.exports = promisePool;