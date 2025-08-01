import mongoose from "mongoose";

const parkingSlotSchema = new mongoose.Schema({
  slotNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  location: {
    type: String,
    required: true,
    trim: true,
    // Example: "Ground Floor - 01", "First Floor - EV 05"
  },
  slotType: {
    type: String,
    required: true,
    enum: ['regular', 'compact', 'ev', 'handicap'],
    default: 'regular'
  },
  status: {
    type: String,
    required: true,
    enum: ['available', 'occupied', 'maintenance'],
    default: 'available'
  },
});

export default mongoose.models.ParkingSlot || mongoose.model('ParkingSlot', parkingSlotSchema);