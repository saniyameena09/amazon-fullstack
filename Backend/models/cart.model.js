



const db = require('../Config/db.config');
const {DataTypes} = require('sequelize');
const user = require('../models/user.model');
const product = require('../models/product.model');

const cart = db.define('cart',{
    quantaty:{
        type:DataTypes.INTEGER,
        allowNUll:false,
        defaultValue:1
    
    }
})
//user maping with cart store 0 userid
user.hasMany(cart,{foreignkey:'userid'});
cart.belongsTo(user,{foreignkey:'userid'});

//productmaping with cart to fetch a data

product.hasMany(cart,{foreignkey:'productid'});
cart.belongsTo(product,{foreignkey:'productid'});

module.exports= cart