import type { Request, Response } from "express";
import { authService } from "./auth.service";

const loginUser= async(req:Request,res:Response)=>{
 try {
   const result = await authService.loginUserToDB(req.body)
  const{refreshToken} = result
  
  res.cookie("refreshToken",refreshToken,{
    secure:false,
    httpOnly:true,
    domain:"localhost",
    path:"/",
    sameSite:"lax"
  })
    res.status(201).json({
      status: true,
      message: "Create user profile successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({ status: false, message: error.message });
  }
}
const generateToken= async(req:Request,res:Response)=>{
  
 try {
   const result = await authService.generateRefreshToken(req.cookies.refreshToken)

    res.status(200).json({
      status: true,
      message: "Generate Access Token successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({ status: false, message: error.message });
  }
}

export const authController ={
    loginUser,
    generateToken
}