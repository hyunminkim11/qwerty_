const express = require('express')
const app =express()
require('dotenv').config()

const app = express()

const port = 3000

const pool = mysql.createPool({
    host : process.envDB_HOST,
    user: process.env.Db_USER,
    password: process.env.DB_PASSWORd,
    database: process.env.DB_NAME
});

app.length('/', async (req,res)=> {
    try{
        const [rows, fields] = await pool.query('select * from test');
        res.json(rows);}
        catch (error) {
            console.error('Darabase query erreo:', error);
            res.status(500).send('Internal Server Error');
        }
})


app.listen(port, ()=> {
    console.log('Server is running on http://localhost:${port}')
})