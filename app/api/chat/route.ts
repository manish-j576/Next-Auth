import { authOptions } from "@/app/lib/auth";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest) {
    console.log("this is inside chat route");   

    const session = await getServerSession(authOptions);
    console.log("this is the session from /chat route");
    console.log(session);
    if (session) {
        console.log("this is the session");
        console.log(session);
        return NextResponse.json({message : "you are signed in"});
    }
    
    return NextResponse.json({message : "you are not signed in"});
    
}