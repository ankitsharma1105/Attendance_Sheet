import express from 'express';
import { studentsData, BATCHES } from '../data/initialData.js';
import { verifyAdminToken } from './auth.js';

const router = express.Router();

// GET all batches metadata
router.get('/batches', (req, res) => {
  const batchStats = BATCHES.map((batch) => {
    const studentsInBatch = studentsData.filter(s => s.batchNo === batch);
    return {
      name: batch,
      totalStudents: studentsInBatch.length,
      presentCount: studentsInBatch.filter(s => s.status === 'Present').length,
      absentCount: studentsInBatch.filter(s => s.status === 'Absent').length,
      lateCount: studentsInBatch.filter(s => s.status === 'Late').length,
    };
  });

  res.json({
    success: true,
    batches: BATCHES,
    batchStats
  });
});

// GET all students (with optional batch & search query filtering)
router.get('/', (req, res) => {
  const { batch, q, status } = req.query;
  let results = [...studentsData];

  if (batch && batch !== 'All') {
    results = results.filter(s => s.batchNo.toLowerCase() === batch.toLowerCase());
  }

  if (status && status !== 'All') {
    results = results.filter(s => s.status.toLowerCase() === status.toLowerCase());
  }

  if (q) {
    const query = q.toLowerCase().trim();
    results = results.filter(s =>
      s.name.toLowerCase().includes(query) ||
      s.receivedNo.toLowerCase().includes(query) ||
      s.batchNo.toLowerCase().includes(query)
    );
  }

  res.json({
    success: true,
    total: results.length,
    students: results
  });
});

// POST add a new student (Protected: Only Admin can add)
router.post('/', verifyAdminToken, (req, res) => {
  const { name, course, batchNo, dateOfJoin, receivedNo, contact, status } = req.body;

  if (!name || !batchNo || !receivedNo || !dateOfJoin) {
    return res.status(400).json({
      success: false,
      message: 'Name, Batch No, Received No, and Date of Join are required fields.'
    });
  }

  const newStudent = {
    id: `STU-${Date.now().toString().slice(-4)}`,
    receivedNo: receivedNo.trim(),
    name: name.trim(),
    course: (course && course.trim()) || 'General',
    batchNo: batchNo.trim(),
    dateOfJoin,
    contact: contact || '',
    status: status || 'Present'
  };

  studentsData.unshift(newStudent);

  res.status(201).json({
    success: true,
    message: 'Student added successfully',
    student: newStudent
  });
});

// PUT update student details or attendance status
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const index = studentsData.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Student not found'
    });
  }

  studentsData[index] = {
    ...studentsData[index],
    ...req.body
  };

  res.json({
    success: true,
    message: 'Student updated successfully',
    student: studentsData[index]
  });
});

// DELETE a student (Protected: Only Admin can delete)
router.delete('/:id', verifyAdminToken, (req, res) => {
  const { id } = req.params;
  const index = studentsData.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Student not found'
    });
  }

  const deleted = studentsData.splice(index, 1);

  res.json({
    success: true,
    message: 'Student deleted successfully',
    student: deleted[0]
  });
});

export default router;
