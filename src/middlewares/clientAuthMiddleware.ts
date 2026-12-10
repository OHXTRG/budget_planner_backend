import asyncWrapper from "../utils/asyncWrapper.js"
import createCustomError from "../utils/createCustomError.js";
import jwt from 'jsonwebtoken'
import type { Request, Response, NextFunction } from "express";

const authenticate = () => {
    return [
        asyncWrapper((req: Request, res: Response, next: NextFunction) => {
            const authorizationToken = req.headers.authorization;

            if (!authorizationToken) {

                next(createCustomError(401, "Unauthorize"))
                return;
            }
            const token = authorizationToken.split(" ")[1];
            
            const JWT_CLIENT_SECRET = process.env.JWT_SECRET_CLIENT;
            if(!JWT_CLIENT_SECRET){
                next(createCustomError(500, "server error"));
                return ;
            }


            // validate token
            const data = jwt.verify(token, JWT_CLIENT_SECRET)

            next(createCustomError(401, "Unauthorize"));


            next();
        })
    ]
}


export default authenticate;