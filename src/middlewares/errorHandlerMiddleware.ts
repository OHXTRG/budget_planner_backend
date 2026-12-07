import { CustomError } from "../utils/createCustomError.js";
import type { Request, Response, NextFunction } from "express";


const errorHandler = (err : unknown, req : Request , res: Response , next: NextFunction)=>{
    if(err instanceof CustomError){
        return res.status(err.code ?? 500).json({
        success : false,
        message: err.message
    })
    }else{
        return res.status(500).json({
            success :false,
            message : "internal server error"
        })
    }
}

export default errorHandler