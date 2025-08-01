import mongoose from "mongoose";


const vehicleSchema = new mongoose.Schema({
  numberPlate: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  vehicleType: {
    type: String,
    required: true,
    enum: ['car', 'bike', 'ev', 'handicap'], 
    default: 'car'
  }
}, {
  timestamps: true
});

export default mongoose.models.Vehicle || mongoose.model('Vehicle', vehicleSchema);
