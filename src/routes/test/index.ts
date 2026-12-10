import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import asyncWrapper from '../../utils/asyncWrapper';
import createCustomError from '../../utils/createCustomError';
import { prisma } from "../../db/config"


const router = express.Router();

router.get("/health-check", asyncWrapper(

    (req: Request, res: Response) => {
        console.log('in the req')
        return res.status(203).json({
            success: true
        })
    }
)

);

router.get("/db-check", asyncWrapper(
    async (req: Request, res: Response, next: NextFunction) => {
        const result = await prisma.$queryRaw<{ count: bigint }[]>`
      SELECT COUNT(*) AS count
      FROM information_schema.tables
      WHERE table_schema = 'public'
        AND table_type = 'BASE TABLE'
    `;

        res.status(200).json({
            status: "ok",
            tableCount: Number(result[0].count),
        });
    }
))



export default router;