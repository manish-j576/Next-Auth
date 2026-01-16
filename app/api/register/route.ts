import { prisma } from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request:NextRequest) {

    try{

        const { name , email , password} = await request.json()
        
        // iif user already exist 
        const user = await prisma.user.findFirst({
            where : {
                email : email
            }
        })
        
        if(user){
        return NextResponse.json({
            message : "User already exist"
        })
    }

    await prisma.user.create({
        data : {
            name : name,
            email : email,
            password : password
        }
    })

    return NextResponse.json({
        messege : "User created successfully"
    })
}catch(e){
    return NextResponse.json({
        error : "Error occured"
    })
}


}