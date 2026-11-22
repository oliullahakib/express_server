import type { NextFunction, Request, Response } from "express";

const globalErrorHandaler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({status:false,message:err.message || "Internal Server Error"});
}

export default globalErrorHandaler