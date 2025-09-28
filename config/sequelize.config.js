const { config } = require("dotenv");
const { Sequelize } = require("sequelize");
config()
const sequelize = new Sequelize({
    dialect: 'mysql',
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    logging: false
})
sequelize.authenticate().then(() => {
    console.log('connected to database');
}).catch(err => {
    console.log('cannot connected to database');

})
module.exports = sequelize