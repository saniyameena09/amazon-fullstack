//import sequelize


require('dotenv').config();
const Sequelize = require('sequelize');
//database configuration(setup)
const db = new Sequelize(process.env.dbname,
    process.env.dbusername,process.env.dbpassword,{
    host:process.env.host,
    dialect:'mysql',
});
module.exports = db