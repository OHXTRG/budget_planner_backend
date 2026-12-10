import express from 'express';
import clientRoutes from './client/index.js'
import type {Request , Response } from 'express'
import TestRotutes from './test/index'

const router = express.Router();

router.get("health-check",(req : Request ,res : Response)=>{
    res.status(203).json({
        success : true
    })
})

/* connect all the routes here  
eg..

router.use(clientAppRoute);

router.use(adminAppRoute);
*/

router.use("/client",  clientRoutes);

router.use("/test",TestRotutes)


export default router;


