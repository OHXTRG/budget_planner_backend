import type { Request, Response, NextFunction } from "express";
import { RequestHandler } from "express-serve-static-core";

const asyncWrapper = (fn:RequestHandler): RequestHandler=>{
    return async(req : Request, res: Response , next:NextFunction)=>{
        try{
            await fn(req, res ,next);
        }catch(error){
            console.log(error,"error catch in async wrapper");
            next(error);
        }
    }
}


export default asyncWrapper;