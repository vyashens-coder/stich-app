// LocalStorage Mock Database for Paw World

const getTodayStr = (offset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split('T')[0];
};

const DEFAULT_TRANSACTIONS = [
  { id: 'TX-1001', type: 'sale', category: 'Dog Food', item: 'Orijen Premium Fit & Trim 5.4kg', amount: 6200, mode: 'cash', time: '2 mins ago', date: getTodayStr(0), collectedBy: 'Khushbu' },
  { id: 'TX-1002', type: 'sale', category: 'Accessories', item: 'Hermes Gold-Studded Leather Collar', amount: 12500, mode: 'upi', time: '15 mins ago', date: getTodayStr(0), collectedBy: 'Khushbu' },
  { id: 'TX-1003', type: 'expense', category: 'Utilities', item: 'Apple Air Purifiers maintenance', amount: 3500, mode: 'upi', time: '1 hour ago', date: getTodayStr(0), collectedBy: 'Khushbu' },
  { id: 'TX-1004', type: 'sale', category: 'Medicine', item: 'Apoquel Allergy Relief 100 Tab', amount: 8500, mode: 'card', time: '2 hours ago', date: getTodayStr(0), collectedBy: 'Parmesh' },
  { id: 'TX-1005', type: 'sale', category: 'Cat Food', item: 'Applaws Wild Caviar Pate x12', amount: 3360, mode: 'cash', time: 'Yesterday', date: getTodayStr(-1), collectedBy: 'Khushbu' },
  { id: 'TX-1006', type: 'expense', category: 'Grooming', item: 'Imported Organic Lavender Shampoo', amount: 4200, mode: 'cash', time: 'Yesterday', date: getTodayStr(-1), collectedBy: 'Khushbu' },
  { id: 'TX-1007', type: 'sale', category: 'Hostel', item: 'Rocky Boarding Presidential Suite Stay', amount: 7500, mode: 'upi', time: '2 days ago', date: getTodayStr(-2), collectedBy: 'Madan' },
  { id: 'TX-1008', type: 'expense', category: 'Inventory', item: 'Wholesale Import Orijen Dry Kibble', amount: 48000, mode: 'upi', time: '3 days ago', date: getTodayStr(-3), collectedBy: 'Khushbu' },
  { id: 'TX-1009', type: 'sale', category: 'Dog Sale', item: 'Golden Retriever Puppy Sale', amount: 15000, mode: 'cash', time: '3 days ago', date: getTodayStr(-3), collectedBy: 'Ashok' }
];

const DEFAULT_HOSTEL = [
  { id: 'H-101', petName: 'Bruno', breed: 'Labrador', ownerName: 'Rahul Sharma', phone: '9876543210', checkInDate: getTodayStr(-4), daysPlanned: 7, rate: 1200, instructions: 'Premium organic diet only. Twice daily brush out. Walk in park.', status: 'staying', avatar: '🐕', img: DOG_IMAGE_BASE64 },
  { id: 'H-102', petName: 'Luna', breed: 'Persian Cat', ownerName: 'Pooja Verma', phone: '9123456789', checkInDate: getTodayStr(-3), daysPlanned: 5, rate: 950, instructions: 'Comfy isolation cabin. Warm milk and daily visual stimulation screen.', status: 'staying', avatar: '🐱', img: CAT_IMAGE_BASE64 },
  { id: 'H-103', petName: 'Rocky', breed: 'German Shepherd', ownerName: 'Vikram Singh', phone: '9812739481', checkInDate: getTodayStr(-9), daysPlanned: 6, rate: 1500, instructions: 'Presidential Suite. Structured socialization & active training sessions.', status: 'checked-out', avatar: '🐕', img: DOG_IMAGE_BASE64 },
  { id: 'H-104', petName: 'Coco', breed: 'Pug', ownerName: 'Amit Patel', phone: '9898989898', checkInDate: getTodayStr(-1), daysPlanned: 3, rate: 1100, instructions: 'Air-conditioned room. Clean fold structures & face moisture check.', status: 'staying', avatar: '🐶', img: DOG_IMAGE_BASE64 }
];

const DEFAULT_TASKS = [
  { id: 'T-1', title: 'Prepare organic meal prep for Boarders', staff: 'Madan', priority: 'high', column: 'todo', dueDate: getTodayStr(0), avatar: '🧹' },
  { id: 'T-2', title: 'Deliver Hermes Collar to client residence', staff: 'Ashok', priority: 'medium', column: 'in-progress', dueDate: getTodayStr(0), avatar: '🧑🌾' },
  { id: 'T-3', title: 'Administer Apoquel allergy schedule', staff: 'Parmesh', priority: 'high', column: 'todo', dueDate: getTodayStr(0), avatar: '💉' },
  { id: 'T-4', title: 'Settle digital ledger & reconcile UPI payments', staff: 'Khushbu', priority: 'medium', column: 'todo', dueDate: getTodayStr(0), avatar: '🧑💼' },
  { id: 'T-5', title: 'Order replacement silk grooming brushes', staff: 'Manohar', priority: 'low', column: 'done', dueDate: getTodayStr(-1), avatar: '🤝' }
];

const DEFAULT_INVENTORY = [
  { id: 'I-1', name: 'Orijen Premium Fit & Trim 5.4kg', category: 'Dog Food', brand: 'Orijen', stock: 12, minStock: 5, buyPrice: 4500, sellPrice: 6200, status: 'sufficient' },
  { id: 'I-2', name: 'Hermes Gold-Studded Leather Collar', category: 'Accessories', brand: 'Hermes', stock: 2, minStock: 3, buyPrice: 8000, sellPrice: 12500, status: 'low' },
  { id: 'I-3', name: 'Applaws Wild Caviar Pate (Can)', category: 'Cat Food', brand: 'Applaws', stock: 0, minStock: 15, buyPrice: 180, sellPrice: 280, status: 'critical' },
  { id: 'I-4', name: 'Apoquel Allergy Relief 100 Tab', category: 'Medicine', brand: 'Zoetis', stock: 8, minStock: 2, buyPrice: 6500, sellPrice: 8500, status: 'sufficient' },
  { id: 'I-5', name: 'Chris Christensen Silk Finish Brush', category: 'Accessories', brand: 'Christensen', stock: 1, minStock: 3, buyPrice: 1200, sellPrice: 1900, status: 'low' }
];

const DEFAULT_CUSTOMERS = [
  { id: 'C-1', name: 'Rahul Sharma', phone: '9876543210', petNames: 'Bruno (Lab)', totalSpent: 7500, lastVisit: getTodayStr(-4), visits: 8, badge: 'Regular' },
  { id: 'C-2', name: 'Pooja Verma', phone: '9123456789', petNames: 'Luna (Persian Cat)', totalSpent: 3200, lastVisit: getTodayStr(-3), visits: 3, badge: 'Returning' },
  { id: 'C-3', name: 'Karan Malhotra', phone: '9999888877', petNames: 'Sheru (GSD)', totalSpent: 1200, lastVisit: getTodayStr(-1), visits: 1, badge: 'New' }
];

const DEFAULT_SUPPLIERS = [
  { id: 'S-1', name: 'Deluxe Pet Distributors', phone: '9811122233', totalDue: 15000, lastPaymentDate: getTodayStr(-14), status: 'overdue' },
  { id: 'S-2', name: 'Himalaya Wellness Pharma', phone: '9833344455', totalDue: 3500, lastPaymentDate: getTodayStr(-9), status: 'due' },
  { id: 'S-3', name: 'Drools India Pvt Ltd', phone: '9877788899', totalDue: 0, lastPaymentDate: getTodayStr(-1), status: 'paid' }
];

const DEFAULT_ANIMALS = [
  { id: 'A-101', name: 'Golden Retriever Puppies', type: 'Dog', age: '45 Days', price: 15000, quantity: 3, avatar: '🐕', status: 'available' },
  { id: 'A-102', name: 'Persian Blue Kitten', type: 'Cat', age: '2 Months', price: 12000, quantity: 1, avatar: '🐱', status: 'available' },
  { id: 'A-103', name: 'Lovebirds Breeding Pair', type: 'Bird', age: '6 Months', price: 22000, quantity: 2, avatar: '🦜', status: 'available' }
];

const DEFAULT_PET_MEDICAL = [
  { id: 'M-201', petName: 'Bruno', ownerName: 'Rahul Sharma', lastVaccination: getTodayStr(-45), nextVaccinationDue: getTodayStr(15), vaccineType: 'DHPPi + Rabies Booster', dietPlan: 'High-protein organic dry food, twice daily', groomingCycle: 'Every 2 weeks', dewormingDate: getTodayStr(-20), notes: 'Allergic to wheat gluten. Healthy weight.' },
  { id: 'M-202', petName: 'Luna', ownerName: 'Pooja Verma', lastVaccination: getTodayStr(-70), nextVaccinationDue: getTodayStr(110), vaccineType: 'FVRCP (Cat Flu)', dietPlan: 'Wet salmon pate, morning/night', groomingCycle: 'Every 4 weeks', dewormingDate: getTodayStr(-42), notes: 'Grooming includes special coat combing for long hair.' },
  { id: 'M-203', petName: 'Rocky', ownerName: 'Vikram Singh', lastVaccination: getTodayStr(-28), nextVaccinationDue: getTodayStr(150), vaccineType: 'Anti-Rabies', dietPlan: 'Puppy raw mix, 3 times daily', groomingCycle: 'Every 3 weeks', dewormingDate: getTodayStr(-28), notes: 'Active training diet.' }
];

const DEFAULT_RECONCILIATIONS = [
  { date: getTodayStr(-1), openingCash: 5000, expectedCash: 8360, actualCash: 8360, cashDiscrepancy: 0, expectedUpi: 10860, actualUpi: 10860, upiDiscrepancy: 0, status: 'matched' }
];

const DEFAULT_ATTENDANCE = [
  { staffName: 'Gulshan', role: 'Owner', status: 'present', backupStaff: 'Khushbu', schedule: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
  { staffName: 'Khushbu', role: 'Counter', status: 'present', backupStaff: 'Ashok', schedule: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] },
  { staffName: 'Ashok', role: 'Operations', status: 'present', backupStaff: 'Manohar', schedule: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] },
  { staffName: 'Madan', role: 'Kennel', status: 'present', backupStaff: 'Ashok', schedule: ['Mon', 'Tue', 'Wed', 'Thu', 'Sat', 'Sun'] },
  { staffName: 'Manohar', role: 'Assistant', status: 'present', backupStaff: 'Ashok', schedule: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] },
  { staffName: 'Parmesh', role: 'Medical', status: 'present', backupStaff: 'Vet on Call', schedule: ['Mon', 'Wed', 'Fri', 'Sat'] }
];

const DEFAULT_BOARDING_PHOTOS = [
  { id: 'BP-1', petId: 'H-101', petName: 'Bruno', date: getTodayStr(-1), photo: DOG_IMAGE_BASE64, status: 'sent', time: '10:15 AM' },
  { id: 'BP-2', petId: 'H-102', petName: 'Luna', date: getTodayStr(-1), photo: CAT_IMAGE_BASE64, status: 'sent', time: '11:00 AM' }
];

// DB Helper class
class PawDB {
  static get(key, defaultValue) {
    const data = localStorage.getItem(`paw_${key}`);
    return data ? JSON.parse(data) : defaultValue;
  }

  static set(key, value) {
    localStorage.setItem(`paw_${key}`, JSON.stringify(value));
  }

  static init() {
    const checkTx = localStorage.getItem('paw_transactions');
    const isOldData = checkTx && checkTx.includes('Drools Focus');
    const needsNewInit = !localStorage.getItem('paw_initialized_v4');
    
    if (!localStorage.getItem('paw_initialized') || isOldData || needsNewInit) {
      PawDB.set('transactions', DEFAULT_TRANSACTIONS);
      PawDB.set('hostel', DEFAULT_HOSTEL);
      PawDB.set('tasks', DEFAULT_TASKS);
      PawDB.set('inventory', DEFAULT_INVENTORY);
      PawDB.set('customers', DEFAULT_CUSTOMERS);
      PawDB.set('suppliers', DEFAULT_SUPPLIERS);
      PawDB.set('animals', DEFAULT_ANIMALS);
      PawDB.set('pet_medical', DEFAULT_PET_MEDICAL);
      PawDB.set('reconciliations', DEFAULT_RECONCILIATIONS);
      PawDB.set('attendance', DEFAULT_ATTENDANCE);
      PawDB.set('boarding_photos', DEFAULT_BOARDING_PHOTOS);
      localStorage.setItem('paw_initialized', 'true');
      localStorage.setItem('paw_initialized_v2', 'true');
      localStorage.setItem('paw_initialized_v3', 'true');
      localStorage.setItem('paw_initialized_v4', 'true');
    }

    if (!localStorage.getItem('paw_pet_medical')) {
      PawDB.set('pet_medical', DEFAULT_PET_MEDICAL);
    }
    if (!localStorage.getItem('paw_reconciliations')) {
      PawDB.set('reconciliations', DEFAULT_RECONCILIATIONS);
    }
    if (!localStorage.getItem('paw_attendance')) {
      PawDB.set('attendance', DEFAULT_ATTENDANCE);
    }
    if (!localStorage.getItem('paw_boarding_photos')) {
      PawDB.set('boarding_photos', DEFAULT_BOARDING_PHOTOS);
    }
  }

  // Generic DB operations
  static list(table) {
    return PawDB.get(table, []);
  }

  static insert(table, record) {
    const data = PawDB.list(table);
    data.unshift(record); // Add to beginning of array
    PawDB.set(table, data);
    return data;
  }

  static update(table, id, callback) {
    let data = PawDB.list(table);
    data = data.map(item => item.id === id ? callback(item) : item);
    PawDB.set(table, data);
    return data;
  }

  static delete(table, id) {
    let data = PawDB.list(table);
    data = data.filter(item => item.id !== id);
    PawDB.set(table, data);
    return data;
  }
}

// Initialise DB
PawDB.init();
window.PawDB = PawDB; // Make global
window.PowDB = PawDB; // Alias for safety
