const jwt = require('jsonewebtoken');
const { decode } = require('jsonwebtoken');
require('dotenv').config();


const ans = function(req,res,next){

    const authheader= req.headers['authorization'];
    if(!authheader)
    return res.status(401).json({message:"no token find"});

    const parts = autheader.split('');
    if(parts.length!=2){
        return res.status(401).json({message:"no token find"});

        const parts = autheader.split9('');
        if(parts.length!=2){
            return res.status(401).json({message:"no token find"});
        }
        const sc= parts[0];
        const token = parts[1];

        if(!/^Bearer$/i.test(sc)){
            return res.status(401).json({message:"no token find"});
        }

        jwt.verify(token,process.env.JWT_SECERT,(err,decode)=>{
            if(err){
                return res.status(401).json({message:"token not matched"});
            }
            req.userId= decode.id;
            next();
        });
    };

}

module.exports = ans