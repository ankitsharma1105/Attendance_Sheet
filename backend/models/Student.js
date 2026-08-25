// backend/models/Student.js
import mongoose from 'mongoose';

const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  receivedNo: { type: String, required: true, unique: true },
  contact: { type: String, default: '' },
  course: { type: String, required: true },
  batchNo: { type: String, required: true },
  dateOfJoin: { type: Date, default: Date.now },
  status: { type: String, enum: ['Present', 'Absent', 'Late', 'Leave'], default: 'Present' },
  attendanceHistory: { type: Map, of: String, default: {} },
});

export default mongoose.model('Student', StudentSchema);
