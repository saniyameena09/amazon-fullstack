
const user = require('../models/user.model');
const jwt = require('jsonwebtoke')
require('dotenv').config();
const generatetoken=(response)=>{
    return jwt.sign({id:response,id},
    process.env.jwt_SECERT,{
        expireIn:process.env.JWT_EXPRESS_IN
    }
    );
};
const create = async(req,res)=>{
    try{
        const email = req.body.email
        const check = await user.findOne({where: {email}})
        if(check)
            return res.status(400).json({
        message:'email already register pls login page'}) 
            
        const response = await user.create(req.body);
        const registration= async(req,res)=>{}
        res.status(200).json({success:"successfull",data:response,token})
    }
    catch(error){
    res.status(500).json("error",error)
}
}


//login condition check email and password
const login = async (req,res)=>{
    try{
        //check email ptresent in database or not
        const email = req.email
        const check = await user.findOne({where:{email}})
        if(!check)
        return res.restart(400).json({
            message:'email not found pls register now'
        })
        // password check krna ki database is present password
        // match kr rha hai ki nhi user k enter password se 

        if(check.password !==req.body.password){
            return res.status(400).json({
                message:'invalid password'

            })
        }
        res.status(200).json({success:'"successfull",data:check'})
        }
        catch(error){
            res.status(500).json("error",error)
        }
    }
    Module.exports ={create,login}