import express from 'express';
import { studentsData, attendanceRecords } from '../data/initialData.js';

const router = express.Router();

// GET daily attendance summary
router.get('/summary', (req, res) => {
  const total = studentsData.length;
  const present = studentsData.filter(s => s.status === 'Present').length;
  const absent = studentsData.filter(s => s.status === 'Absent').length;
  const late = studentsData.filter(s => s.status === 'Late').length;
  const leave = studentsData.filter(s => s.status === 'Leave').length;

  const attendanceRate = total > 0 ? Math.round((present / total) * 100) : 0;

  res.json({
    success: true,
    stats: {
      total,
      present,
      absent,
      late,
      leave,
      attendanceRate: `${attendanceRate}%`
    }
  });
});

// POST bulk mark attendance for a specific batch or all
router.post('/bulk-mark', (req, res) => {
  const { batchNo, status } = req.body;

  if (!status) {
    return res.status(400).json({ success: false, message: 'Status is required' });
  }

  let updatedCount = 0;
  studentsData.forEach(student => {
    if (!batchNo || batchNo === 'All' || student.batchNo === batchNo) {
      student.status = status;
      updatedCount++;
    }
  });

  // Log record
  attendanceRecords.push({
    timestamp: new Date().toISOString(),
    batchNo: batchNo || 'All',
    status,
    updatedCount
  });

  res.json({
    success: true,
    message: `Marked ${updatedCount} students as ${status}`,
    updatedCount
  });
});

export default router;
