import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import ParkingSession from "@/models/ParkingSession";
import ParkingSlot from "@/models/ParkingSlot";


export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
    await dbConnect();
    const sessionId = params.id;

    try {
        const session = await ParkingSession.findById(sessionId);
        if (!session) {
            return NextResponse.json({ success: false, error: "Session not found" }, { status: 404 });
        }
        const exitTime = new Date()
        const entryTime = new Date(session.entryTime)
        const duration = Math.ceil((exitTime.getTime() - entryTime.getTime()) / (1000 * 60 * 60))

        let billingAmount = 0;
        if (session.billingType === "hourly") {
            if (duration <= 1) billingAmount = 50;
            else if (duration <= 3) billingAmount = 100;
            else if (duration <= 6) billingAmount = 150;
            else billingAmount = 200;
        } else {
            billingAmount = session.billingAmount || 150;
        }

        session.exitTime = exitTime.toISOString();
        session.duration = duration;
        session.billingAmount = billingAmount;
        session.status = "completed";

        await session.save();

        // Mark the associated slot as available
        await ParkingSlot.findByIdAndUpdate(session.slotId, { status: "available" });


        return NextResponse.json({ success: true, data: session }, { status: 200 });

    } catch (error) {
        console.error("[SESSION_PATCH_ERROR]", error);
        return NextResponse.json({ success: false, error: "Failed to update session" }, { status: 500 });
    }
}