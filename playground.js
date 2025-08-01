// playground.js

// Import the database connection function
import { dbConnect } from './lib/db.js';
// Import the ParkingSlot model
import ParkingSlot from './models/ParkingSlot.js';

const sampleSlots = [
  // Ground Floor - Regular Car Slots
  {
    slotNumber: 'GF-01',
    location: 'Ground Floor - 01',
    slotType: 'regular', // Updated to lowercase
    status: 'available' // Updated to lowercase
  },
  {
    slotNumber: 'GF-02',
    location: 'Ground Floor - 02',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-03',
    location: 'Ground Floor - 03',
    slotType: 'regular',
    status: 'available' // Updated to lowercase
  },
  {
    slotNumber: 'GF-04',
    location: 'Ground Floor - 04',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-05',
    location: 'Ground Floor - 05',
    slotType: 'regular',
    status: 'available' // Updated to lowercase
  },
  {
    slotNumber: 'GF-06',
    location: 'Ground Floor - 06',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-07',
    location: 'Ground Floor - 07',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-08',
    location: 'Ground Floor - 08',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-09',
    location: 'Ground Floor - 09',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-10',
    location: 'Ground Floor - 10',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-11',
    location: 'Ground Floor - 11',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-12',
    location: 'Ground Floor - 12',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-13',
    location: 'Ground Floor - 13',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-14',
    location: 'Ground Floor - 14',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-15',
    location: 'Ground Floor - 15',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-16',
    location: 'Ground Floor - 16',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-17',
    location: 'Ground Floor - 17',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-18',
    location: 'Ground Floor - 18',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-19',
    location: 'Ground Floor - 19',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'GF-20',
    location: 'Ground Floor - 20',
    slotType: 'regular',
    status: 'available'
  },
  // Ground Floor - Compact Car Slots
  {
    slotNumber: 'GF-C01',
    location: 'Ground Floor - Compact 01',
    slotType: 'compact', // Updated to lowercase
    status: 'available'
  },
  {
    slotNumber: 'GF-C02',
    location: 'Ground Floor - Compact 02',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'GF-C03',
    location: 'Ground Floor - Compact 03',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'GF-C04',
    location: 'Ground Floor - Compact 04',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'GF-C05',
    location: 'Ground Floor - Compact 05',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'GF-C06',
    location: 'Ground Floor - Compact 06',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'GF-C07',
    location: 'Ground Floor - Compact 07',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'GF-C08',
    location: 'Ground Floor - Compact 08',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'GF-C09',
    location: 'Ground Floor - Compact 09',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'GF-C10',
    location: 'Ground Floor - Compact 10',
    slotType: 'compact',
    status: 'available'
  },
  // Ground Floor - EV Charging Slots
  {
    slotNumber: 'GF-EV01',
    location: 'Ground Floor - EV 01',
    slotType: 'ev', // Updated to lowercase
    status: 'available',
    isChargerAvailable: true // Assuming EV slots always have a charger
  },
  {
    slotNumber: 'GF-EV02',
    location: 'Ground Floor - EV 02',
    slotType: 'ev',
    status: 'available',
    isChargerAvailable: true
  },
  {
    slotNumber: 'GF-EV03',
    location: 'Ground Floor - EV 03',
    slotType: 'ev',
    status: 'available',
    isChargerAvailable: true
  },
  {
    slotNumber: 'GF-EV04',
    location: 'Ground Floor - EV 04',
    slotType: 'ev',
    status: 'available',
    isChargerAvailable: true
  },
  {
    slotNumber: 'GF-EV05',
    location: 'Ground Floor - EV 05',
    slotType: 'ev',
    status: 'available',
    isChargerAvailable: true
  },
  {
    slotNumber: 'GF-EV06',
    location: 'Ground Floor - EV 06',
    slotType: 'ev',
    status: 'available',
    isChargerAvailable: true
  },
  {
    slotNumber: 'GF-EV07',
    location: 'Ground Floor - EV 07',
    slotType: 'ev',
    status: 'available',
    isChargerAvailable: true
  },
  {
    slotNumber: 'GF-EV08',
    location: 'Ground Floor - EV 08',
    slotType: 'ev',
    status: 'available',
    isChargerAvailable: true
  },
  // Ground Floor - Handicap Accessible Slots
  {
    slotNumber: 'GF-H01',
    location: 'Ground Floor - Accessible 01',
    slotType: 'handicap', // Updated to lowercase
    status: 'available'
  },
  {
    slotNumber: 'GF-H02',
    location: 'Ground Floor - Accessible 02',
    slotType: 'handicap',
    status: 'available'
  },
  {
    slotNumber: 'GF-H03',
    location: 'Ground Floor - Accessible 03',
    slotType: 'handicap',
    status: 'available'
  },
  {
    slotNumber: 'GF-H04',
    location: 'Ground Floor - Accessible 04',
    slotType: 'handicap',
    status: 'available'
  },
  // First Floor - Regular Car Slots
  {
    slotNumber: 'F1-01',
    location: 'First Floor - 01',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-02',
    location: 'First Floor - 02',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-03',
    location: 'First Floor - 03',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-04',
    location: 'First Floor - 04',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-05',
    location: 'First Floor - 05',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-06',
    location: 'First Floor - 06',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-07',
    location: 'First Floor - 07',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-08',
    location: 'First Floor - 08',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-09',
    location: 'First Floor - 09',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-10',
    location: 'First Floor - 10',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-11',
    location: 'First Floor - 11',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-12',
    location: 'First Floor - 12',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-13',
    location: 'First Floor - 13',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-14',
    location: 'First Floor - 14',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-15',
    location: 'First Floor - 15',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-16',
    location: 'First Floor - 16',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-17',
    location: 'First Floor - 17',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-18',
    location: 'First Floor - 18',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-19',
    location: 'First Floor - 19',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-20',
    location: 'First Floor - 20',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-21',
    location: 'First Floor - 21',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-22',
    location: 'First Floor - 22',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-23',
    location: 'First Floor - 23',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-24',
    location: 'First Floor - 24',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'F1-25',
    location: 'First Floor - 25',
    slotType: 'regular',
    status: 'available'
  },
  // First Floor - EV Slots
  {
    slotNumber: 'F1-EV01',
    location: 'First Floor - EV 01',
    slotType: 'ev',
    status: 'available',
    isChargerAvailable: true
  },
  {
    slotNumber: 'F1-EV02',
    location: 'First Floor - EV 02',
    slotType: 'ev',
    status: 'available',
    isChargerAvailable: true
  },
  {
    slotNumber: 'F1-EV03',
    location: 'First Floor - EV 03',
    slotType: 'ev',
    status: 'available',
    isChargerAvailable: true
  },
  {
    slotNumber: 'F1-EV04',
    location: 'First Floor - EV 04',
    slotType: 'ev',
    status: 'available',
    isChargerAvailable: true
  },
  {
    slotNumber: 'F1-EV05',
    location: 'First Floor - EV 05',
    slotType: 'ev',
    status: 'available',
    isChargerAvailable: true
  },
  {
    slotNumber: 'F1-EV06',
    location: 'First Floor - EV 06',
    slotType: 'ev',
    status: 'available',
    isChargerAvailable: true
  },
  // Basement Level 1 - Regular Slots
  {
    slotNumber: 'B1-01',
    location: 'Basement Level 1 - 01',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-02',
    location: 'Basement Level 1 - 02',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-03',
    location: 'Basement Level 1 - 03',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-04',
    location: 'Basement Level 1 - 04',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-05',
    location: 'Basement Level 1 - 05',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-06',
    location: 'Basement Level 1 - 06',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-07',
    location: 'Basement Level 1 - 07',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-08',
    location: 'Basement Level 1 - 08',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-09',
    location: 'Basement Level 1 - 09',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-10',
    location: 'Basement Level 1 - 10',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-11',
    location: 'Basement Level 1 - 11',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-12',
    location: 'Basement Level 1 - 12',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-13',
    location: 'Basement Level 1 - 13',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-14',
    location: 'Basement Level 1 - 14',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-15',
    location: 'Basement Level 1 - 15',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-16',
    location: 'Basement Level 1 - 16',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-17',
    location: 'Basement Level 1 - 17',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-18',
    location: 'Basement Level 1 - 18',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-19',
    location: 'Basement Level 1 - 19',
    slotType: 'regular',
    status: 'available'
  },
  {
    slotNumber: 'B1-20',
    location: 'Basement Level 1 - 20',
    slotType: 'regular',
    status: 'available'
  },
  // Basement Level 1 - Compact Slots
  {
    slotNumber: 'B1-C01',
    location: 'Basement Level 1 - Compact 01',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'B1-C02',
    location: 'Basement Level 1 - Compact 02',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'B1-C03',
    location: 'Basement Level 1 - Compact 03',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'B1-C04',
    location: 'Basement Level 1 - Compact 04',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'B1-C05',
    location: 'Basement Level 1 - Compact 05',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'B1-C06',
    location: 'Basement Level 1 - Compact 06',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'B1-C07',
    location: 'Basement Level 1 - Compact 07',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'B1-C08',
    location: 'Basement Level 1 - Compact 08',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'B1-C09',
    location: 'Basement Level 1 - Compact 09',
    slotType: 'compact',
    status: 'available'
  },
  {
    slotNumber: 'B1-C10',
    location: 'Basement Level 1 - Compact 10',
    slotType: 'compact',
    status: 'available'
  }
];

async function seedParkingSlots() {
  let conn;
  try {
    // 1. Connect to the database
    conn = await dbConnect();
    console.log('Database connected successfully!');

    // 2. Clear existing ParkingSlot data (optional, for fresh seeding)
    await ParkingSlot.deleteMany({});
    console.log('Existing parking slots cleared.');

    // 3. Insert the sample data
    const result = await ParkingSlot.insertMany(sampleSlots);
    console.log(`Successfully inserted ${result.length} parking slots.`);

    // 4. Verify data by fetching and logging
    const allSlots = await ParkingSlot.find({});
    console.log(`Found ${allSlots.length} slots in the database after insertion:`);
    // Uncomment the line below if you want to see the full objects in the console
    console.log(allSlots);

  } catch (error) {
    console.error('Error seeding parking slots:', error);
  } finally {
    // 5. Close the database connection
    if (conn) {
      // Mongoose doesn't require explicit disconnect for `insertMany` in a script context
      // but if you were doing more complex operations, you might use mongoose.connection.close()
      console.log('Seeding process completed.');
      process.exit(0); // Exit the process cleanly
    }
  }
}

// Run the seeding function
seedParkingSlots();
