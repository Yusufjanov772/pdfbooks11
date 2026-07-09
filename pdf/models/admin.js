const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");


const Admin = sequelize.define("Admin", {

    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },


    telegram_id:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
    },


    username:{
        type:DataTypes.STRING
    },


    added_by:{
        type:DataTypes.STRING
    }


});


module.exports = Admin;