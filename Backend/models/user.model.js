// name , email ,password , mobile no. ,profile photo


const db = require('../Config/db.config');
const {DataTypes} = require('sequelize');

const user = db.define('user' ,{

    name:{
        type:DataTypes.STRING,
        ALLOWNull:false

    },
    password:{
        type:DataTypes.STRING,
        ALLOWNull:false

    },
    mobileno:{
        type:DataTypes.STRING,
        ALLOWNull:false
    },
    email:{
        type:DataTypes.STRING,
        ALLOWNull:false

    },
    profilephoto:{
        type:DataTypes.STRING,
        ALLOWNull:false

    }
})
user.sync({force:false})
try{
    console.log('user table sync successful')
}
catch(error){
    console.log('error',err)
}
module.exports=user
