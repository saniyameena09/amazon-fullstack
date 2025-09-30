const db = require('../Config/db.config');
const {DataTypes} = require('sequelize');
const product = db.define('product' ,{

    name:{
        type:DataTypes.STRING,
        aLLOWNull:false

    },
    password:{
        type:DataTypes.STRING,
        aLLOWNull:false

    },
    mobileno:{
        type:DataTypes.STRING,
        aLLOWNull:false
    },
    email:{
        type:DataTypes.STRING,
        aLLOWNull:false

    },
    profilephoto:{
        type:DataTypes.STRING,
        aLLOWNull:false

    }
})
product.sync({force:false})
try{
    console.log('product table sync successful')
}
catch(error){
    console.log('error',err)
}
module.exports = product


