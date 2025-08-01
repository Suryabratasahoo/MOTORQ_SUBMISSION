import mongoose from "mongoose";

const parkingSessionSchema = new mongoose.Schema({
  vehicleNumberPlate: {
    type: String,
    required: true,
    uppercase: true,
    trim: true,
    // Reference by vehicle's numberPlate (not ObjectId)
  },
  slotId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ParkingSlot',
    required: true
  },
  entryTime: {
    type: Date,
    required: true,
    default: Date.now
  },
  exitTime: {
    type: Date
  },
  status: {
    type: String,
    enum: ['active', 'completed'],
    default: 'active'
  },
  billingType: {
    type: String,
    enum: ['hourly', 'daypass'],
    required: true
  },
  billingAmount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

export default mongoose.models.ParkingSession || mongoose.model('ParkingSession', parkingSessionSchema);
