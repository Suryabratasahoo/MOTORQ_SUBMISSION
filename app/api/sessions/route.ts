import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import ParkingSlot from "@/models/ParkingSlot";
import ParkingSession from "@/models/ParkingSession";
import Vehicle from "@/models/Vehicle";

export async function POST(req: NextRequest) {
    await dbConnect();
    try {
        const body = await req.json();
        const { vehicleNumberPlate, vehicleType, slotId, billingType } = body;
        if (!vehicleNumberPlate || !vehicleType || !slotId || !billingType) {
            return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
        }
        const plate=vehicleNumberPlate.trim().toUpperCase();

        // checking the slot
        const slot = await ParkingSlot.findById(slotId);
        if (!slot) {
            return NextResponse.json({ success: false, error: "Slot not found" }, { status: 404 });
        }
        if( slot.status !== "available") {
            return NextResponse.json({ success: false, error: "Slot is not available" }, { status: 400 });
        }

        // checking the vehicle
        let vehicle = await Vehicle.findOne({ numberPlate: plate,vehicleType });
        if(!vehicle){
            vehicle =await Vehicle.create({numberPlate:plate,vehicleType})
        }

        // creating the session
        const session=await ParkingSession.create({
            vehicleNumberPlate: plate,
            slotId,
            billingType,
            status:"active",
            entryTime:new Date().toISOString(),
        })
        // updating the slot status
        slot.status= "occupied";
        await slot.save();
        return NextResponse.json({ success: true, data: session }, { status: 201 });
    }catch(error){
        console.error("[SESSION_POST_ERROR]",error);
        return NextResponse.json({ success: false, error: "Failed to create session" }, { status: 500 });
    }
}