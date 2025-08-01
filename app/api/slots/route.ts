import {dbConnect} from "@/lib/db"
import ParkingSlot from "@/models/ParkingSlot"
import { NextResponse } from "next/server"



export async function GET(){
    try{
        await dbConnect()
        const slots=await ParkingSlot.find({});
        console.log("Fetched slots:", slots);
        return NextResponse.json({success:true,data:slots})
    }catch(error){
        console.error("Error fetching slots:", error)
        return NextResponse.json({success:false,message:"Failed to fetch slots"})
    }
}