import "../env.js"
import crypto from 'crypto';
import jwt from 'jsonwebtoken'
import createCustomError from "./createCustomError.js";


const generateJWTSecret = ()=>{
    return crypto.randomBytes(32).toString('hex');
}


const generateJwtToken = ( data:any)=>{
    const jwt_sct = process.env.JWT_SECRET_CLIENT;
    if(!jwt_sct){
        throw createCustomError(500 , "Server Error");
        
    }
    return  jwt.sign(data,jwt_sct);
}

