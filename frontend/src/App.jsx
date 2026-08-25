

import React, { useState, useEffect } from 'react'
import './App.css'

const BATCH_CAPACITY = 9

const BATCH_LIST = [
  'Batch 1 (10:00 to 11:00)',
  'Batch 2 (11:00 to 12:00)',
  'Batch 3 (12:00 to 1:00)',
  'Lunch Break (1:00 to 2:00)',
  'Batch 4 (2:00 to 3:00)',
  'Batch 5 (3:00 to 4:00)',
  'Batch 6 (4:00 to 5:00)',
  'Batch 7 (5:00 to 6:00)',
  'Batch 8 (6:00 to 7:00)'
]

const DEFAULT_COURSES = [
  'Basic-IT',
  'Data science',
  'tally',
  'advanced excel',
  'digital marketing',
  'Big byte'
]

// --- Date Helpers for Date-Wise Attendance ---
const getTodayStr = () => new Date().toISOString().split('T')[0]

const shiftDateStr = (dateStr, days) => {
  const parts = dateStr.split('-').map(Number)
  const d = new Date(parts[0], parts[1] - 1, parts[2])
  d.setDate(d.getDate() + days)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

const formatDisplayDate = (dateStr) => {
  if (!dateStr) return ''
  const parts = dateStr.split('-').map(Number)
  const d = new Date(parts[0], parts[1] - 1, parts[2])
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

const formatRelativeDate = (dateStr) => {
  const today = getTodayStr()
  const yesterday = shiftDateStr(today, -1)
  if (dateStr === today) return `Today (${formatDisplayDate(dateStr)})`
  if (dateStr === yesterday) return `Yesterday (${formatDisplayDate(dateStr)})`
  return formatDisplayDate(dateStr)
}

// Normalizes any batch string to standard 'Batch 1' through 'Batch 8'
const normalizeBatch = (b) => {
  if (!b) return ''
  const trimmed = String(b).trim()
  const match = trimmed.match(/Batch\s*(\d+)/i)
  if (match) return `Batch ${match[1]}`
  if (trimmed.toLowerCase().includes('basic-it')) return 'Batch 1'
  if (trimmed.toLowerCase().includes('data science')) return 'Batch 2'
  if (trimmed.toLowerCase().includes('advanced excel')) return 'Batch 3'
  if (trimmed.toLowerCase().includes('tally')) return 'Batch 4'
  if (trimmed.toLowerCase().includes('big byte')) return 'Batch 5'
  if (trimmed.toLowerCase().includes('digital mark')) return 'Batch 6'
  if (trimmed.toLowerCase().includes('cyber security')) return 'Batch 7'
  if (trimmed.toLowerCase().includes('web dev')) return 'Batch 8'
  return trimmed
}

// Generate realistic seed attendance history for past 14 days for students
const generateSeedHistory = (studentIndex, baseStatus) => {
  const today = getTodayStr()
  const history = {}
  const statuses = ['Present', 'Present', 'Present', 'Absent', 'Late', 'Present', 'Present', 'Present']
  
  for (let i = 0; i <= 14; i++) {
    const date = shiftDateStr(today, -i)
    if (i === 0) {
      history[date] = baseStatus || 'Present'
    } else {
      const hash = (studentIndex * 7 + i * 13) % statuses.length
      history[date] = (baseStatus === 'Absent' && i <= 2) ? 'Absent' : statuses[hash]
    }
  }
  return history
}

const initialStudents = [
  // --- BATCH 1 (9 Students, Mixed Courses: Basic-IT, Advanced Excel, Tally, Web Dev) ---
  { id: 'STU-001', receivedNo: 'REC-1001', name: 'Aarav Mehra', course: 'Basic-IT Skills', batchNo: 'Batch 1', batchIndex: 1, dateOfJoin: '2025-01-10', contact: '+91 98765 43210', status: 'Present', attendanceHistory: generateSeedHistory(1, 'Present') },
  { id: 'STU-002', receivedNo: 'REC-1002', name: 'Priya Sharma', course: 'Basic-IT Skills', batchNo: 'Batch 1', batchIndex: 1, dateOfJoin: '2025-01-12', contact: '+91 98765 43211', status: 'Present', attendanceHistory: generateSeedHistory(2, 'Present') },
  { id: 'STU-003', receivedNo: 'REC-1003', name: 'Kunal Verma', course: 'Basic-IT Skills', batchNo: 'Batch 1', batchIndex: 1, dateOfJoin: '2025-01-14', contact: '+91 98765 43212', status: 'Present', attendanceHistory: generateSeedHistory(3, 'Present') },
  { id: 'STU-004', receivedNo: 'REC-1004', name: 'Neha Gupta', course: 'Advanced Excel & Analytics', batchNo: 'Batch 1', batchIndex: 1, dateOfJoin: '2025-01-15', contact: '+91 98765 43213', status: 'Present', attendanceHistory: generateSeedHistory(4, 'Present') },
  { id: 'STU-005', receivedNo: 'REC-1005', name: 'Ritik Joshi', course: 'Advanced Excel & Analytics', batchNo: 'Batch 1', batchIndex: 1, dateOfJoin: '2025-01-18', contact: '+91 98765 43214', status: 'Late', attendanceHistory: generateSeedHistory(5, 'Late') },
  { id: 'STU-006', receivedNo: 'REC-1006', name: 'Tanya Kapoor', course: 'Tally Prime & GST', batchNo: 'Batch 1', batchIndex: 1, dateOfJoin: '2025-01-20', contact: '+91 98765 43215', status: 'Present', attendanceHistory: generateSeedHistory(6, 'Present') },
  { id: 'STU-007', receivedNo: 'REC-1007', name: 'Aman Bansal', course: 'Tally Prime & GST', batchNo: 'Batch 1', batchIndex: 1, dateOfJoin: '2025-01-22', contact: '+91 98765 43216', status: 'Absent', attendanceHistory: generateSeedHistory(7, 'Absent') },
  { id: 'STU-008', receivedNo: 'REC-1008', name: 'Simran Kaur', course: 'Web Development', batchNo: 'Batch 1', batchIndex: 1, dateOfJoin: '2025-01-25', contact: '+91 98765 43217', status: 'Present', attendanceHistory: generateSeedHistory(8, 'Present') },
  { id: 'STU-009', receivedNo: 'REC-1009', name: 'Devansh Tiwari', course: 'Web Development', batchNo: 'Batch 1', batchIndex: 1, dateOfJoin: '2025-01-28', contact: '+91 98765 43218', status: 'Present', attendanceHistory: generateSeedHistory(9, 'Present') },

  // --- BATCH 2 (9 Students, Mixed Courses: Data Science, Big Byte, Digital Marketing, Cyber Security) ---
  { id: 'STU-010', receivedNo: 'REC-1010', name: 'Rohan Singhania', course: 'Data Science & AI', batchNo: 'Batch 2', batchIndex: 2, dateOfJoin: '2025-01-15', contact: '+91 98765 43219', status: 'Absent', attendanceHistory: generateSeedHistory(10, 'Absent') },
  { id: 'STU-011', receivedNo: 'REC-1011', name: 'Ananya Pandey', course: 'Data Science & AI', batchNo: 'Batch 2', batchIndex: 2, dateOfJoin: '2025-01-18', contact: '+91 98765 43220', status: 'Late', attendanceHistory: generateSeedHistory(11, 'Late') },
  { id: 'STU-012', receivedNo: 'REC-1012', name: 'Yash Choudhary', course: 'Data Science & AI', batchNo: 'Batch 2', batchIndex: 2, dateOfJoin: '2025-01-20', contact: '+91 98765 43221', status: 'Present', attendanceHistory: generateSeedHistory(12, 'Present') },
  { id: 'STU-013', receivedNo: 'REC-1013', name: 'Pooja Mishra', course: 'Big Byte Programming', batchNo: 'Batch 2', batchIndex: 2, dateOfJoin: '2025-01-22', contact: '+91 98765 43222', status: 'Present', attendanceHistory: generateSeedHistory(13, 'Present') },
  { id: 'STU-014', receivedNo: 'REC-1014', name: 'Varun Malhotra', course: 'Big Byte Programming', batchNo: 'Batch 2', batchIndex: 2, dateOfJoin: '2025-01-25', contact: '+91 98765 43223', status: 'Present', attendanceHistory: generateSeedHistory(14, 'Present') },
  { id: 'STU-015', receivedNo: 'REC-1015', name: 'Shreya Das', course: 'Digital Marketing & SEO', batchNo: 'Batch 2', batchIndex: 2, dateOfJoin: '2025-01-28', contact: '+91 98765 43224', status: 'Present', attendanceHistory: generateSeedHistory(15, 'Present') },
  { id: 'STU-016', receivedNo: 'REC-1016', name: 'Nikhil Rao', course: 'Digital Marketing & SEO', batchNo: 'Batch 2', batchIndex: 2, dateOfJoin: '2025-02-01', contact: '+91 98765 43225', status: 'Present', attendanceHistory: generateSeedHistory(16, 'Present') },
  { id: 'STU-017', receivedNo: 'REC-1017', name: 'Muskan Sethi', course: 'Cyber Security & Ethical Hacking', batchNo: 'Batch 2', batchIndex: 2, dateOfJoin: '2025-02-03', contact: '+91 98765 43226', status: 'Absent', attendanceHistory: generateSeedHistory(17, 'Absent') },
  { id: 'STU-018', receivedNo: 'REC-1018', name: 'Aditya Rajput', course: 'Cyber Security & Ethical Hacking', batchNo: 'Batch 2', batchIndex: 2, dateOfJoin: '2025-02-05', contact: '+91 98765 43227', status: 'Present', attendanceHistory: generateSeedHistory(18, 'Present') },

  // --- BATCH 3 (9 Students, Mixed Courses: Advanced Excel, Tally, Basic-IT, Web Dev) ---
  { id: 'STU-019', receivedNo: 'REC-1019', name: 'Manish Sen', course: 'Advanced Excel & Analytics', batchNo: 'Batch 3', batchIndex: 3, dateOfJoin: '2025-02-01', contact: '+91 98765 43228', status: 'Present', attendanceHistory: generateSeedHistory(19, 'Present') },
  { id: 'STU-020', receivedNo: 'REC-1020', name: 'Sneha Kulkarni', course: 'Advanced Excel & Analytics', batchNo: 'Batch 3', batchIndex: 3, dateOfJoin: '2025-02-05', contact: '+91 98765 43229', status: 'Present', attendanceHistory: generateSeedHistory(20, 'Present') },
  { id: 'STU-021', receivedNo: 'REC-1021', name: 'Harshvardhan Patel', course: 'Tally Prime & GST', batchNo: 'Batch 3', batchIndex: 3, dateOfJoin: '2025-02-07', contact: '+91 98765 43230', status: 'Late', attendanceHistory: generateSeedHistory(21, 'Late') },
  { id: 'STU-022', receivedNo: 'REC-1022', name: 'Riya Saxena', course: 'Tally Prime & GST', batchNo: 'Batch 3', batchIndex: 3, dateOfJoin: '2025-02-10', contact: '+91 98765 43231', status: 'Present', attendanceHistory: generateSeedHistory(22, 'Present') },
  { id: 'STU-023', receivedNo: 'REC-1023', name: 'Vivek Aggarwal', course: 'Basic-IT Skills', batchNo: 'Batch 3', batchIndex: 3, dateOfJoin: '2025-02-12', contact: '+91 98765 43232', status: 'Present', attendanceHistory: generateSeedHistory(23, 'Present') },
  { id: 'STU-024', receivedNo: 'REC-1024', name: 'Ishita Bhatt', course: 'Basic-IT Skills', batchNo: 'Batch 3', batchIndex: 3, dateOfJoin: '2025-02-15', contact: '+91 98765 43233', status: 'Present', attendanceHistory: generateSeedHistory(24, 'Present') },
  { id: 'STU-025', receivedNo: 'REC-1025', name: 'Saurabh Shukla', course: 'Basic-IT Skills', batchNo: 'Batch 3', batchIndex: 3, dateOfJoin: '2025-02-18', contact: '+91 98765 43234', status: 'Absent', attendanceHistory: generateSeedHistory(25, 'Absent') },
  { id: 'STU-026', receivedNo: 'REC-1026', name: 'Deepika Yadav', course: 'Web Development', batchNo: 'Batch 3', batchIndex: 3, dateOfJoin: '2025-02-20', contact: '+91 98765 43235', status: 'Present', attendanceHistory: generateSeedHistory(26, 'Present') },
  { id: 'STU-027', receivedNo: 'REC-1027', name: 'Karan Grover', course: 'Web Development', batchNo: 'Batch 3', batchIndex: 3, dateOfJoin: '2025-02-22', contact: '+91 98765 43236', status: 'Present', attendanceHistory: generateSeedHistory(27, 'Present') },

  // --- BATCH 4 (9 Students, Mixed Courses: Tally, Advanced Excel, Digital Marketing, Basic-IT, Data Science) ---
  { id: 'STU-028', receivedNo: 'REC-1028', name: 'Rahul Nambiar', course: 'Tally Prime & GST', batchNo: 'Batch 4', batchIndex: 4, dateOfJoin: '2025-02-10', contact: '+91 98765 43237', status: 'Present', attendanceHistory: generateSeedHistory(28, 'Present') },
  { id: 'STU-029', receivedNo: 'REC-1029', name: 'Divya Nair', course: 'Tally Prime & GST', batchNo: 'Batch 4', batchIndex: 4, dateOfJoin: '2025-02-12', contact: '+91 98765 43238', status: 'Present', attendanceHistory: generateSeedHistory(29, 'Present') },
  { id: 'STU-030', receivedNo: 'REC-1030', name: 'Abhishek Chauhan', course: 'Tally Prime & GST', batchNo: 'Batch 4', batchIndex: 4, dateOfJoin: '2025-02-14', contact: '+91 98765 43239', status: 'Present', attendanceHistory: generateSeedHistory(30, 'Present') },
  { id: 'STU-031', receivedNo: 'REC-1031', name: 'Meenakshi Soni', course: 'Advanced Excel & Analytics', batchNo: 'Batch 4', batchIndex: 4, dateOfJoin: '2025-02-16', contact: '+91 98765 43240', status: 'Late', attendanceHistory: generateSeedHistory(31, 'Late') },
  { id: 'STU-032', receivedNo: 'REC-1032', name: 'Gaurav Chawla', course: 'Advanced Excel & Analytics', batchNo: 'Batch 4', batchIndex: 4, dateOfJoin: '2025-02-18', contact: '+91 98765 43241', status: 'Present', attendanceHistory: generateSeedHistory(32, 'Present') },
  { id: 'STU-033', receivedNo: 'REC-1033', name: 'Pragya Goswami', course: 'Digital Marketing & SEO', batchNo: 'Batch 4', batchIndex: 4, dateOfJoin: '2025-02-20', contact: '+91 98765 43242', status: 'Present', attendanceHistory: generateSeedHistory(33, 'Present') },
  { id: 'STU-034', receivedNo: 'REC-1034', name: 'Mohit Ahluwalia', course: 'Digital Marketing & SEO', batchNo: 'Batch 4', batchIndex: 4, dateOfJoin: '2025-02-22', contact: '+91 98765 43243', status: 'Absent', attendanceHistory: generateSeedHistory(34, 'Absent') },
  { id: 'STU-035', receivedNo: 'REC-1035', name: 'Sunita Mittal', course: 'Basic-IT Skills', batchNo: 'Batch 4', batchIndex: 4, dateOfJoin: '2025-02-25', contact: '+91 98765 43244', status: 'Present', attendanceHistory: generateSeedHistory(35, 'Present') },
  { id: 'STU-036', receivedNo: 'REC-1036', name: 'Tarun Rawat', course: 'Data Science & AI', batchNo: 'Batch 4', batchIndex: 4, dateOfJoin: '2025-02-28', contact: '+91 98765 43245', status: 'Present', attendanceHistory: generateSeedHistory(36, 'Present') },

  // --- BATCH 5 (9 Students, Mixed Courses: Big Byte, Web Dev, Cyber Security, Data Science, Advanced Excel) ---
  { id: 'STU-037', receivedNo: 'REC-1037', name: 'Rohit Bhatia', course: 'Big Byte Programming', batchNo: 'Batch 5', batchIndex: 5, dateOfJoin: '2025-02-14', contact: '+91 98765 43246', status: 'Absent', attendanceHistory: generateSeedHistory(37, 'Absent') },
  { id: 'STU-038', receivedNo: 'REC-1038', name: 'Pallavi Deshmukh', course: 'Big Byte Programming', batchNo: 'Batch 5', batchIndex: 5, dateOfJoin: '2025-02-16', contact: '+91 98765 43247', status: 'Present', attendanceHistory: generateSeedHistory(38, 'Present') },
  { id: 'STU-039', receivedNo: 'REC-1039', name: 'Ayush Merchant', course: 'Big Byte Programming', batchNo: 'Batch 5', batchIndex: 5, dateOfJoin: '2025-02-18', contact: '+91 98765 43248', status: 'Present', attendanceHistory: generateSeedHistory(39, 'Present') },
  { id: 'STU-040', receivedNo: 'REC-1040', name: 'Komal Goyal', course: 'Web Development', batchNo: 'Batch 5', batchIndex: 5, dateOfJoin: '2025-02-20', contact: '+91 98765 43249', status: 'Present', attendanceHistory: generateSeedHistory(40, 'Present') },
  { id: 'STU-041', receivedNo: 'REC-1041', name: 'Sameer Siddiqui', course: 'Web Development', batchNo: 'Batch 5', batchIndex: 5, dateOfJoin: '2025-02-22', contact: '+91 98765 43250', status: 'Late', attendanceHistory: generateSeedHistory(41, 'Late') },
  { id: 'STU-042', receivedNo: 'REC-1042', name: 'Jyoti Roy', course: 'Cyber Security & Ethical Hacking', batchNo: 'Batch 5', batchIndex: 5, dateOfJoin: '2025-02-25', contact: '+91 98765 43251', status: 'Present', attendanceHistory: generateSeedHistory(42, 'Present') },
  { id: 'STU-043', receivedNo: 'REC-1043', name: 'Chirag Pillai', course: 'Cyber Security & Ethical Hacking', batchNo: 'Batch 5', batchIndex: 5, dateOfJoin: '2025-02-28', contact: '+91 98765 43252', status: 'Present', attendanceHistory: generateSeedHistory(43, 'Present') },
  { id: 'STU-044', receivedNo: 'REC-1044', name: 'Sonali Chopra', course: 'Data Science & AI', batchNo: 'Batch 5', batchIndex: 5, dateOfJoin: '2025-03-01', contact: '+91 98765 43253', status: 'Present', attendanceHistory: generateSeedHistory(44, 'Present') },
  { id: 'STU-045', receivedNo: 'REC-1045', name: 'Naveen Prasad', course: 'Advanced Excel & Analytics', batchNo: 'Batch 5', batchIndex: 5, dateOfJoin: '2025-03-03', contact: '+91 98765 43254', status: 'Absent', attendanceHistory: generateSeedHistory(45, 'Absent') },

  // --- BATCH 6 (9 Students, Mixed Courses: Digital Marketing, Basic-IT, Tally, Big Byte, Web Dev) ---
  { id: 'STU-046', receivedNo: 'REC-1046', name: 'Kabir Roy', course: 'Digital Marketing & SEO', batchNo: 'Batch 6', batchIndex: 6, dateOfJoin: '2025-03-01', contact: '+91 98765 43255', status: 'Present', attendanceHistory: generateSeedHistory(46, 'Present') },
  { id: 'STU-047', receivedNo: 'REC-1047', name: 'Fatima Khan', course: 'Digital Marketing & SEO', batchNo: 'Batch 6', batchIndex: 6, dateOfJoin: '2025-03-03', contact: '+91 98765 43256', status: 'Present', attendanceHistory: generateSeedHistory(47, 'Present') },
  { id: 'STU-048', receivedNo: 'REC-1048', name: 'Vicky Ahir', course: 'Digital Marketing & SEO', batchNo: 'Batch 6', batchIndex: 6, dateOfJoin: '2025-03-05', contact: '+91 98765 43257', status: 'Present', attendanceHistory: generateSeedHistory(48, 'Present') },
  { id: 'STU-049', receivedNo: 'REC-1049', name: 'Shweta Sengupta', course: 'Basic-IT Skills', batchNo: 'Batch 6', batchIndex: 6, dateOfJoin: '2025-03-07', contact: '+91 98765 43258', status: 'Late', attendanceHistory: generateSeedHistory(49, 'Late') },
  { id: 'STU-050', receivedNo: 'REC-1050', name: 'Deepak Jha', course: 'Basic-IT Skills', batchNo: 'Batch 6', batchIndex: 6, dateOfJoin: '2025-03-09', contact: '+91 98765 43259', status: 'Present', attendanceHistory: generateSeedHistory(50, 'Present') },
  { id: 'STU-051', receivedNo: 'REC-1051', name: 'Tanu Jain', course: 'Tally Prime & GST', batchNo: 'Batch 6', batchIndex: 6, dateOfJoin: '2025-03-11', contact: '+91 98765 43260', status: 'Present', attendanceHistory: generateSeedHistory(51, 'Present') },
  { id: 'STU-052', receivedNo: 'REC-1052', name: 'Alok Tripathi', course: 'Tally Prime & GST', batchNo: 'Batch 6', batchIndex: 6, dateOfJoin: '2025-03-13', contact: '+91 98765 43261', status: 'Present', attendanceHistory: generateSeedHistory(52, 'Present') },
  { id: 'STU-053', receivedNo: 'REC-1053', name: 'Sakshi Dubey', course: 'Big Byte Programming', batchNo: 'Batch 6', batchIndex: 6, dateOfJoin: '2025-03-15', contact: '+91 98765 43262', status: 'Absent', attendanceHistory: generateSeedHistory(53, 'Absent') },
  { id: 'STU-054', receivedNo: 'REC-1054', name: 'Rajat Batra', course: 'Web Development', batchNo: 'Batch 6', batchIndex: 6, dateOfJoin: '2025-03-17', contact: '+91 98765 43263', status: 'Present', attendanceHistory: generateSeedHistory(54, 'Present') },

  // --- BATCH 7 (9 Students, Mixed Courses: Cyber Security, Data Science, Big Byte, Advanced Excel, Web Dev) ---
  { id: 'STU-055', receivedNo: 'REC-1055', name: 'Zeeshan Ali', course: 'Cyber Security & Ethical Hacking', batchNo: 'Batch 7', batchIndex: 7, dateOfJoin: '2025-03-05', contact: '+91 98765 43264', status: 'Late', attendanceHistory: generateSeedHistory(55, 'Late') },
  { id: 'STU-056', receivedNo: 'REC-1056', name: 'Rashi Mahajan', course: 'Cyber Security & Ethical Hacking', batchNo: 'Batch 7', batchIndex: 7, dateOfJoin: '2025-03-07', contact: '+91 98765 43265', status: 'Present', attendanceHistory: generateSeedHistory(56, 'Present') },
  { id: 'STU-057', receivedNo: 'REC-1057', name: 'Sumit Bhardwaj', course: 'Cyber Security & Ethical Hacking', batchNo: 'Batch 7', batchIndex: 7, dateOfJoin: '2025-03-09', contact: '+91 98765 43266', status: 'Present', attendanceHistory: generateSeedHistory(57, 'Present') },
  { id: 'STU-058', receivedNo: 'REC-1058', name: 'Natasha Bose', course: 'Data Science & AI', batchNo: 'Batch 7', batchIndex: 7, dateOfJoin: '2025-03-11', contact: '+91 98765 43267', status: 'Present', attendanceHistory: generateSeedHistory(58, 'Present') },
  { id: 'STU-059', receivedNo: 'REC-1059', name: 'Pranav Kothari', course: 'Data Science & AI', batchNo: 'Batch 7', batchIndex: 7, dateOfJoin: '2025-03-13', contact: '+91 98765 43268', status: 'Present', attendanceHistory: generateSeedHistory(59, 'Present') },
  { id: 'STU-060', receivedNo: 'REC-1060', name: 'Preeti Hegde', course: 'Big Byte Programming', batchNo: 'Batch 7', batchIndex: 7, dateOfJoin: '2025-03-15', contact: '+91 98765 43269', status: 'Present', attendanceHistory: generateSeedHistory(60, 'Present') },
  { id: 'STU-061', receivedNo: 'REC-1061', name: 'Farhan Qureshi', course: 'Big Byte Programming', batchNo: 'Batch 7', batchIndex: 7, dateOfJoin: '2025-03-17', contact: '+91 98765 43270', status: 'Absent', attendanceHistory: generateSeedHistory(61, 'Absent') },
  { id: 'STU-062', receivedNo: 'REC-1062', name: 'Kritika Sood', course: 'Advanced Excel & Analytics', batchNo: 'Batch 7', batchIndex: 7, dateOfJoin: '2025-03-19', contact: '+91 98765 43271', status: 'Present', attendanceHistory: generateSeedHistory(62, 'Present') },
  { id: 'STU-063', receivedNo: 'REC-1063', name: 'Akash Sengupta', course: 'Web Development', batchNo: 'Batch 7', batchIndex: 7, dateOfJoin: '2025-03-21', contact: '+91 98765 43272', status: 'Late', attendanceHistory: generateSeedHistory(63, 'Late') },

  // --- BATCH 8 (9 Students, Mixed Courses: Web Dev, Digital Marketing, Basic-IT, Tally, Cyber Security) ---
  { id: 'STU-064', receivedNo: 'REC-1064', name: 'Harshil Shah', course: 'Web Development', batchNo: 'Batch 8', batchIndex: 8, dateOfJoin: '2025-03-10', contact: '+91 98765 43273', status: 'Present', attendanceHistory: generateSeedHistory(64, 'Present') },
  { id: 'STU-065', receivedNo: 'REC-1065', name: 'Anjali Maurya', course: 'Web Development', batchNo: 'Batch 8', batchIndex: 8, dateOfJoin: '2025-03-12', contact: '+91 98765 43274', status: 'Present', attendanceHistory: generateSeedHistory(65, 'Present') },
  { id: 'STU-066', receivedNo: 'REC-1066', name: 'Sahil Khatri', course: 'Web Development', batchNo: 'Batch 8', batchIndex: 8, dateOfJoin: '2025-03-14', contact: '+91 98765 43275', status: 'Present', attendanceHistory: generateSeedHistory(66, 'Present') },
  { id: 'STU-067', receivedNo: 'REC-1067', name: 'Bhavya Kaushik', course: 'Digital Marketing & SEO', batchNo: 'Batch 8', batchIndex: 8, dateOfJoin: '2025-03-16', contact: '+91 98765 43276', status: 'Present', attendanceHistory: generateSeedHistory(67, 'Present') },
  { id: 'STU-068', receivedNo: 'REC-1068', name: 'Chetan Mathur', course: 'Digital Marketing & SEO', batchNo: 'Batch 8', batchIndex: 8, dateOfJoin: '2025-03-18', contact: '+91 98765 43277', status: 'Late', attendanceHistory: generateSeedHistory(68, 'Late') },
  { id: 'STU-069', receivedNo: 'REC-1069', name: 'Garima Vashishta', course: 'Basic-IT Skills', batchNo: 'Batch 8', batchIndex: 8, dateOfJoin: '2025-03-20', contact: '+91 98765 43278', status: 'Present', attendanceHistory: generateSeedHistory(69, 'Present') },
  { id: 'STU-070', receivedNo: 'REC-1070', name: 'Mayank Gautam', course: 'Basic-IT Skills', batchNo: 'Batch 8', batchIndex: 8, dateOfJoin: '2025-03-22', contact: '+91 98765 43279', status: 'Absent', attendanceHistory: generateSeedHistory(70, 'Absent') },
  { id: 'STU-071', receivedNo: 'REC-1071', name: 'Shivani Rana', course: 'Tally Prime & GST', batchNo: 'Batch 8', batchIndex: 8, dateOfJoin: '2025-03-24', contact: '+91 98765 43280', status: 'Present', attendanceHistory: generateSeedHistory(71, 'Present') },
  { id: 'STU-072', receivedNo: 'REC-1072', name: 'Tejasvi Dixit', course: 'Cyber Security & Ethical Hacking', batchNo: 'Batch 8', batchIndex: 8, dateOfJoin: '2025-03-26', contact: '+91 98765 43281', status: 'Present', attendanceHistory: generateSeedHistory(72, 'Present') }
]

const DEFAULT_ADMIN = {
  name: 'Admin',
  username: 'admin',
  password: 'admin123'
}

function App() {
  // Course State
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('attendance_courses_list_v2')
    return saved ? JSON.parse(saved) : DEFAULT_COURSES
  })

  // Students State (Load with clean Batch 1 - Batch 8 random student names & mixed courses)
  const [students, setStudents] = useState(() => {
    const batchVersion = localStorage.getItem('attendance_custom_batch_version')
    const saved = localStorage.getItem('attendance_students_data')
    if (batchVersion === 'v9_multi_course_per_batch' && saved) {
      try {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length >= 72) {
          return parsed.map(s => ({
            ...s,
            batchNo: normalizeBatch(s.batchNo)
          }))
        }
      } catch (err) {
        console.error(err)
      }
    }
    localStorage.setItem('attendance_custom_batch_version', 'v9_multi_course_per_batch')
    localStorage.setItem('attendance_students_data', JSON.stringify(initialStudents))
    return initialStudents
  })

  // Admin Credentials & Auth State
  const [adminCreds, setAdminCreds] = useState(() => {
    const saved = localStorage.getItem('attendance_admin_credentials')
    return saved ? JSON.parse(saved) : DEFAULT_ADMIN
  })

  const [isAdmin, setIsAdmin] = useState(() => {
    const session = localStorage.getItem('attendance_admin_session')
    return session === 'active'
  })

  // Date-wise Attendance Selection (defaults to Today)
  const [selectedDate, setSelectedDate] = useState(() => getTodayStr())

  // Student Attendance History Modal State
  const [historyStudent, setHistoryStudent] = useState(null)
  const [showHistoryModal, setShowHistoryModal] = useState(false)

  // Filters & Search
  const [selectedBatch, setSelectedBatch] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [courseFilter, setCourseFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  // Modals
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showSettingsModal, setShowSettingsModal] = useState(false)
  const [showCourseModal, setShowCourseModal] = useState(false)
  const [loginModalMessage, setLoginModalMessage] = useState('')

  // New Course Form State
  const [newCourseName, setNewCourseName] = useState('')

  // Login Form
  const [loginUsername, setLoginUsername] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  // Admin Settings Form
  const [settingsName, setSettingsName] = useState('')
  const [settingsUsername, setSettingsUsername] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [settingsError, setSettingsError] = useState('')
  const [settingsSuccess, setSettingsSuccess] = useState('')

  // Toast Notification State
  const [toast, setToast] = useState(null)

  // Theme State
  const [themeColor, setThemeColor] = useState(() => {
    return localStorage.getItem('attendance_theme_color') || 'default'
  })

  useEffect(() => {
    // Remove existing theme classes
    document.body.classList.remove('theme-purple', 'theme-blue', 'theme-green', 'theme-pink')
    
    if (themeColor !== 'default') {
      document.body.classList.add(`theme-${themeColor}`)
    }
    localStorage.setItem('attendance_theme_color', themeColor)
  }, [themeColor])

  // Helper to get full batch display string
  const getBatchDisplay = () => {
    if (selectedBatch === 'All') return 'All Batches';
    const match = BATCH_LIST.find(b => b.includes(selectedBatch));
    return match || selectedBatch;
  };

  // Print Header (visible only in print view)
  const printHeader = (
    <div className="print-header">
      {getBatchDisplay()}
    </div>
  );
  // Edit Student Form State
  const [editingStudent, setEditingStudent] = useState({
    id: '',
    name: '',
    course: 'Basic-IT Skills',
    batchNo: 'Basic-IT',
    receivedNo: '',
    dateOfJoin: '',
    contact: '',
    status: 'Present'
  })

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('attendance_students_data', JSON.stringify(students))
  }, [students])

  useEffect(() => {
    localStorage.setItem('attendance_courses_list_v2', JSON.stringify(courses))
  }, [courses])

  useEffect(() => {
    localStorage.setItem('attendance_admin_credentials', JSON.stringify(adminCreds))
  }, [adminCreds])

  useEffect(() => {
    if (isAdmin) {
      localStorage.setItem('attendance_admin_session', 'active')
    } else {
      localStorage.removeItem('attendance_admin_session')
    }
  }, [isAdmin])

  // Show Toast Helper
  const showToast = (message, type = 'info') => {
    setToast({ message, type })
    setTimeout(() => {
      setToast(null)
    }, 4000)
  }

  // Helper to get status on any specific date
  const getStudentStatusOnDate = (student, dateStr) => {
    if (student?.attendanceHistory && student.attendanceHistory[dateStr]) {
      return student.attendanceHistory[dateStr]
    }
    if (dateStr === getTodayStr()) {
      return student.status || 'Present'
    }
    return 'Present'
  }

  // Open Student Attendance History Modal
  const handleOpenHistoryModal = (student) => {
    setHistoryStudent(student)
    setShowHistoryModal(true)
  }

  // Reload default 9 students per batch
  const handleResetToDefaultDataset = () => {
    if (!isAdmin) {
      handleOpenLogin('🔒 Admin Access Required: Only the Admin can reset the dataset.')
      return
    }
    if (window.confirm('Reset student list to default 9 students per batch (72 total students)?')) {
      setStudents(initialStudents)
      setCourses(DEFAULT_COURSES)
      localStorage.setItem('attendance_custom_batch_version', 'v8_active_random_students')
      localStorage.setItem('attendance_students_data', JSON.stringify(initialStudents))
      showToast('🔄 Dataset reset to 72 students across Batch 1 to Batch 8!', 'success')
    }
  }

  // --- Course Management Handlers ---
  const handleOpenCourseModal = () => {
    if (!isAdmin) {
      handleOpenLogin('🔒 Admin Access Required: Only the Admin can manage and add new courses.')
      return
    }
    setNewCourseName('')
    setShowCourseModal(true)
  }

  const handleAddNewCourse = (e) => {
    e.preventDefault()
    const trimmed = newCourseName.trim()
    if (!trimmed) return

    if (courses.some(c => c.toLowerCase() === trimmed.toLowerCase())) {
      showToast('⚠️ This course already exists.', 'warning')
      return
    }

    const updated = [...courses, trimmed]
    setCourses(updated)
    setNewCourseName('')
    showToast(`🎓 New course "${trimmed}" added successfully!`, 'success')
  }

  const handleDeleteCourse = (courseToDelete) => {
    if (!isAdmin) {
      handleOpenLogin('🔒 Admin Access Required: Only the Admin can delete courses.')
      return
    }
    if (courses.length <= 1) {
      alert('At least one course must remain.')
      return
    }
    if (window.confirm(`Delete course "${courseToDelete}"?`)) {
      setCourses(courses.filter(c => c !== courseToDelete))
      showToast(`Deleted course "${courseToDelete}"`, 'warning')
    }
  }

  // --- Admin Authentication Handlers ---
  const handleOpenLogin = (customMsg = '') => {
    setLoginModalMessage(customMsg)
    setLoginError('')
    setLoginUsername('')
    setLoginPassword('')
    setShowLoginModal(true)
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    setLoginError('')

    if (
      loginUsername.trim() === adminCreds.username &&
      loginPassword === adminCreds.password
    ) {
      setIsAdmin(true)
      setShowLoginModal(false)
      setLoginUsername('')
      setLoginPassword('')
      showToast(`👑 Welcome back, ${adminCreds.name}! Full Admin access is active.`, 'success')
    } else {
      setLoginError('❌ Incorrect username or password. Default is "admin" / "admin123"')
    }
  }

  const handleLogout = () => {
    setIsAdmin(false)
    showToast('👋 Logged out of Admin mode. You are now in Viewer mode.', 'info')
  }

  const handleOpenSettings = () => {
    setSettingsName(adminCreds.name)
    setSettingsUsername(adminCreds.username)
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setSettingsError('')
    setSettingsSuccess('')
    setShowSettingsModal(true)
  }

  const handleSaveSettings = (e) => {
    e.preventDefault()
    setSettingsError('')
    setSettingsSuccess('')

    if (currentPassword !== adminCreds.password) {
      setSettingsError('❌ Current password does not match.')
      return
    }

    if (newPassword && newPassword !== confirmPassword) {
      setSettingsError('❌ New password and confirmation do not match.')
      return
    }

    if (newPassword && newPassword.length < 4) {
      setSettingsError('❌ New password must be at least 4 characters long.')
      return
    }

    const updatedCreds = {
      name: settingsName.trim() || 'Admin',
      username: settingsUsername.trim() || 'admin',
      password: newPassword ? newPassword : adminCreds.password
    }

    setAdminCreds(updatedCreds)
    setSettingsSuccess('✅ Admin profile & credentials updated successfully!')
    showToast('✅ Admin credentials updated successfully!', 'success')
    setTimeout(() => {
      setShowSettingsModal(false)
    }, 1200)
  }

  const handleFillDefaultLogin = () => {
    setLoginUsername(adminCreds.username)
    setLoginPassword(adminCreds.password)
    setLoginError('')
  }

  // --- Student Management Actions with Permissions ---

  // Trigger Add Student Modal (Admin Only)
  const handleOpenAddModal = () => {
    if (!isAdmin) {
      handleOpenLogin('🔒 Admin Access Required: Only the Admin can add new students.')
      return
    }

    const defaultBatch = selectedBatch === 'All' ? BATCH_LIST[0] : selectedBatch

    setNewStudent({
      name: '',
      course: courses[0] || 'Basic-IT Skills',
      batchNo: defaultBatch,
      receivedNo: `REC-${1000 + students.length + 1}`,
      dateOfJoin: getTodayStr(),
      contact: '',
      status: 'Present'
    })
    setShowAddModal(true)
  }

  // Add Student Submit
  const handleAddSubmit = (e) => {
    e.preventDefault()

    if (!isAdmin) {
      setShowAddModal(false)
      handleOpenLogin('🔒 Unauthorized: Only the Admin is allowed to add new students.')
      return
    }

    if (!newStudent.name.trim() || !newStudent.receivedNo.trim()) {
      alert('Please fill in student name and received number.')
      return
    }

    const batchCount = students.filter(s => s.batchNo === newStudent.batchNo).length
    if (batchCount >= BATCH_CAPACITY) {
      const proceed = window.confirm(
        `⚠️ Capacity Notice:\n${newStudent.batchNo} already has ${batchCount} students (Standard capacity: 9 students).\n\nDo you want to add anyway?`
      )
      if (!proceed) return
    }

    const history = generateSeedHistory(students.length + 1, newStudent.status)
    history[selectedDate] = newStudent.status
    const batchIndex = parseInt(newStudent.batchNo.match(/\d+/)?.[0] || '1', 10)

    const created = {
      ...newStudent,
      id: `STU-${Date.now().toString().slice(-4)}`,
      name: newStudent.name.trim(),
      course: newStudent.course.trim() || 'General',
      batchIndex,
      receivedNo: newStudent.receivedNo.trim(),
      contact: newStudent.contact.trim(),
      attendanceHistory: history
    }

    setStudents([created, ...students])
    setShowAddModal(false)
    showToast(`✅ Student "${created.name}" (${created.course}) added to ${created.batchNo}! (${batchCount + 1}/${BATCH_CAPACITY})`, 'success')
  }

  // Trigger Edit Student Modal (Admin Only)
  const handleOpenEditModal = (student) => {
    if (!isAdmin) {
      handleOpenLogin('🔒 Admin Access Required: Only the Admin can edit student details, course, and mobile numbers.')
      return
    }

    setEditingStudent({
      id: student.id,
      name: student.name,
      course: student.course || courses[0] || 'Full Stack Web Development',
      batchNo: student.batchNo,
      receivedNo: student.receivedNo,
      dateOfJoin: student.dateOfJoin,
      contact: student.contact || '',
      status: getStudentStatusOnDate(student, selectedDate),
      attendanceHistory: student.attendanceHistory || {}
    })
    setShowEditModal(true)
  }

  // Edit Student Submit
  const handleEditSubmit = (e) => {
    e.preventDefault()

    if (!isAdmin) {
      setShowEditModal(false)
      handleOpenLogin('🔒 Unauthorized: Only the Admin is allowed to edit student records.')
      return
    }

    if (!editingStudent.name.trim() || !editingStudent.receivedNo.trim()) {
      alert('Student name and received number cannot be empty.')
      return
    }

    const history = { ...(editingStudent.attendanceHistory || {}) }
    history[selectedDate] = editingStudent.status
    const batchIndex = parseInt(editingStudent.batchNo.match(/\d+/)?.[0] || '1', 10)

    const updated = {
      ...editingStudent,
      name: editingStudent.name.trim(),
      course: editingStudent.course.trim() || 'General',
      batchIndex,
      receivedNo: editingStudent.receivedNo.trim(),
      contact: editingStudent.contact.trim(),
      attendanceHistory: history
    }

    setStudents(prev => prev.map(s => s.id === updated.id ? updated : s))
    setShowEditModal(false)
    showToast(`✏️ Student "${updated.name}" (${updated.course}) updated successfully!`, 'success')
  }

  // Delete Student (Admin Only)
  const handleDeleteStudent = (student) => {
    if (!isAdmin) {
      handleOpenLogin('🔒 Admin Access Required: Only the Admin can delete student records.')
      return
    }

    if (window.confirm(`⚠️ Admin Action:\nAre you sure you want to permanently delete "${student.name}" (Course: ${student.course || 'N/A'}, Received No: ${student.receivedNo}) from ${student.batchNo}?`)) {
      setStudents(prev => prev.filter(s => s.id !== student.id))
      showToast(`🗑️ Student "${student.name}" deleted from ${student.batchNo}.`, 'warning')
    }
  }

  // Change Status for Date
  const handleStatusChange = (id, newStatus, date = selectedDate) => {
    if (!isAdmin) {
      handleOpenLogin('🔒 Admin Access Required: Only the Admin can change attendance status.')
      return
    }
    setStudents(prev =>
      prev.map(student => {
        if (student.id === id) {
          const history = { ...(student.attendanceHistory || {}) }
          history[date] = newStatus
          return {
            ...student,
            status: date === getTodayStr() ? newStatus : student.status,
            attendanceHistory: history
          }
        }
        return student
      })
    )

    // Update history modal if open for this student
    if (historyStudent && historyStudent.id === id) {
      setHistoryStudent(prev => {
        const history = { ...(prev.attendanceHistory || {}) }
        history[date] = newStatus
        return { ...prev, attendanceHistory: history }
      })
    }

    showToast(`✅ Status updated to "${newStatus}" for ${formatDisplayDate(date)}`, 'info')
  }

  // Bulk Mark Attendance for Date
  const handleBulkMark = (status, date = selectedDate) => {
    if (!isAdmin) {
      handleOpenLogin('🔒 Admin Access Required: Only the Admin can mark bulk attendance.')
      return
    }
    setStudents(prev =>
      prev.map(student => {
        if (selectedBatch === 'All' || student.batchNo === selectedBatch) {
          const history = { ...(student.attendanceHistory || {}) }
          history[date] = status
          return {
            ...student,
            status: date === getTodayStr() ? status : student.status,
            attendanceHistory: history
          }
        }
        return student
      })
    )
    showToast(`Marked ${selectedBatch === 'All' ? 'all' : selectedBatch} students as ${status} for ${formatDisplayDate(date)}.`, 'info')
  }

  // Date Navigation Helpers
  const handlePrevDay = () => {
    setSelectedDate(prev => shiftDateStr(prev, -1))
  }

  const handleNextDay = () => {
    setSelectedDate(prev => shiftDateStr(prev, 1))
  }

  const handleToday = () => {
    setSelectedDate(getTodayStr())
  }

  // CSV Export (with Date & Previous Attendance)
  const exportToCSV = () => {
    const prevDate = shiftDateStr(selectedDate, -1)
    const headers = [
      `"ATTENDANCE REPORT - ${selectedDate} (${formatDisplayDate(selectedDate)})"\n` +
      `"Received No","Student Name","Course","Batch No","Contact / Mobile","Status on ${selectedDate}","Previous Status (${prevDate})","Date of Join"\n`
    ]
    const rows = filteredStudents.map(s => {
      const statusOnDate = getStudentStatusOnDate(s, selectedDate)
      const statusOnPrev = getStudentStatusOnDate(s, prevDate)
      return `"${s.receivedNo}","${s.name}","${s.course || 'N/A'}","${s.batchNo}","${s.contact || ''}","${statusOnDate}","${statusOnPrev}","${s.dateOfJoin}"`
    })
    const blob = new Blob([headers.concat(rows.join('\n'))], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.setAttribute('href', url)
    link.setAttribute('download', `Attendance_${selectedBatch}_${selectedDate}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    showToast(`📥 Exported Attendance for ${formatDisplayDate(selectedDate)} (${selectedBatch})`, 'success')
  }

  // Filtering (respects selectedDate status and sorted by Batch Number)
  const filteredStudents = students
    .filter(student => {
      const studentBatchNorm = normalizeBatch(student.batchNo)
      const selectedBatchNorm = normalizeBatch(selectedBatch)
      const matchesBatch = selectedBatch === 'All' || studentBatchNorm === selectedBatchNorm || student.batchNo === selectedBatch
      const currentStatus = getStudentStatusOnDate(student, selectedDate)
      const matchesStatus = statusFilter === 'All' || currentStatus === statusFilter
      const matchesCourse = courseFilter === 'All' || student.course === courseFilter
      const q = searchQuery.toLowerCase().trim()
      const matchesSearch =
        !q ||
        student.name.toLowerCase().includes(q) ||
        (student.course && student.course.toLowerCase().includes(q)) ||
        student.receivedNo.toLowerCase().includes(q) ||
        student.batchNo.toLowerCase().includes(q) ||
        (student.contact && student.contact.toLowerCase().includes(q))
      return matchesBatch && matchesStatus && matchesCourse && matchesSearch
    })
    .sort((a, b) => {
      const batchA = a.batchIndex || parseInt(a.batchNo?.match(/\d+/)?.[0] || '999', 10)
      const batchB = b.batchIndex || parseInt(b.batchNo?.match(/\d+/)?.[0] || '999', 10)
      if (batchA !== batchB) return batchA - batchB
      return a.name.localeCompare(b.name)
    })

  // Statistics calculation for the current batch view on selectedDate & prevDate
  const currentScopeStudents = selectedBatch === 'All'
    ? students
    : students.filter(s => normalizeBatch(s.batchNo) === normalizeBatch(selectedBatch) || s.batchNo === selectedBatch)

  const prevDate = shiftDateStr(selectedDate, -1)
  const totalCount = currentScopeStudents.length

  const presentCount = currentScopeStudents.filter(s => getStudentStatusOnDate(s, selectedDate) === 'Present').length
  const absentCount = currentScopeStudents.filter(s => getStudentStatusOnDate(s, selectedDate) === 'Absent').length
  const lateCount = currentScopeStudents.filter(s => getStudentStatusOnDate(s, selectedDate) === 'Late').length
  const attendanceRate = totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0

  const prevPresentCount = currentScopeStudents.filter(s => getStudentStatusOnDate(s, prevDate) === 'Present').length
  const prevAbsentCount = currentScopeStudents.filter(s => getStudentStatusOnDate(s, prevDate) === 'Absent').length
  const prevLateCount = currentScopeStudents.filter(s => getStudentStatusOnDate(s, prevDate) === 'Late').length
  const prevAttendanceRate = totalCount > 0 ? Math.round((prevPresentCount / totalCount) * 100) : 0

  // Quick past 5 dates list for mini attendance strips
  const past5Dates = [
    shiftDateStr(selectedDate, -5),
    shiftDateStr(selectedDate, -4),
    shiftDateStr(selectedDate, -3),
    shiftDateStr(selectedDate, -2),
    shiftDateStr(selectedDate, -1)
  ]

  return (
    <div className="app-container">
      {/* Toast Notification Banner */}
      {toast && (
        <div className={`toast-notification toast-${toast.type}`}>
          <span>{toast.message}</span>
          <button className="toast-close" onClick={() => setToast(null)}>✕</button>
        </div>
      )}

      {/* Header */}
      <header className="header">
        <div className="header-title">
          <h1>📊 Students Attendance Sheet</h1>
          <p>8 Batches • <strong>9 Students per Batch</strong> • Date-Wise Attendance • Multi-Course Management</p>
        </div>

        <div className="header-actions">
          {/* Theme Color Button */}
          <button
            className="btn-admin-pill"
            onClick={() => {
              const themes = ['default', 'purple', 'blue', 'green', 'pink']
              const nextIndex = (themes.indexOf(themeColor) + 1) % themes.length
              setThemeColor(themes[nextIndex])
            }}
            title="Cycle Theme Color"
            style={{ textTransform: 'capitalize' }}
          >
            🎨 {themeColor === 'default' ? 'Indigo' : themeColor}
          </button>

          {/* Manage Courses Button */}
          <button
            className="btn-course-nav"
            onClick={handleOpenCourseModal}
            title={isAdmin ? 'Add & Manage Courses' : 'Admin Login required to manage courses'}
          >
            🎓 Courses ({courses.length})
          </button>

          {/* Admin Role Status Badge & Controls */}
          {isAdmin ? (
            <div className="admin-status-group">
              <div className="badge-admin active" title="Admin mode active: Full privileges to add/edit course, mobile & details, and delete">
                <span className="pulsing-dot"></span>
                <span>👑 Admin: <strong>{adminCreds.name}</strong></span>
              </div>
              <button
                className="btn-admin-pill"
                onClick={handleOpenSettings}
                title="Change Admin Name & Password"
              >
                ⚙️ Settings
              </button>
              <button
                className="btn-admin-pill logout"
                onClick={handleLogout}
                title="Logout from Admin Mode"
              >
                🚪 Logout
              </button>
            </div>
          ) : (
            <div className="admin-status-group">
              <div className="badge-admin viewer" title="Viewer mode: Add, Edit, and Delete are locked for Admin">
                <span>👁️ Viewer Mode</span>
              </div>
              <button
                className="btn-primary btn-login-nav"
                onClick={() => handleOpenLogin()}
                title="Login as Admin to Add, Edit, or Delete records"
              >
                🔐 Admin Login
              </button>
            </div>
          )}

          <button
            className={`btn-primary ${!isAdmin ? 'btn-locked-add' : ''}`}
            onClick={handleOpenAddModal}
            title={isAdmin ? 'Add New Student Record' : 'Admin Login required to add students'}
          >
            <span>{isAdmin ? '➕' : '🔒'}</span> Add New Student
          </button>
        </div>
      </header>

      {/* Admin Notice Banner for Viewers */}
      {!isAdmin && (
        <div className="admin-info-banner">
          <div className="info-banner-left">
            <span className="banner-icon">ℹ️</span>
            <div>
              <strong>Guest / Viewer Mode Active:</strong> You can browse date-wise attendance, view previous attendance history, search, and export data. Login as <strong>Admin</strong> to mark, edit, add, or delete records.
            </div>
          </div>
          <button className="btn-banner-login" onClick={() => handleOpenLogin()}>
            🔐 Login as Admin
          </button>
        </div>
      )}

      {/* --- DATE NAVIGATION & SELECTION BAR --- */}
      <div className="date-navigation-card">
        <div className="date-nav-left">
          <span className="date-nav-icon">📅</span>
          <div className="date-nav-info">
            <span className="date-nav-label">Attendance Date:</span>
            <div className="date-nav-title-row">
              <h2 className="date-nav-display-date">{formatDisplayDate(selectedDate)}</h2>
              <span className={`date-status-pill ${selectedDate === getTodayStr() ? 'today' : selectedDate === prevDate ? 'yesterday' : 'past'}`}>
                {selectedDate === getTodayStr() ? '🟢 Today' : selectedDate === prevDate ? '🟠 Yesterday' : '🗓️ Past Record'}
              </span>
            </div>
          </div>
        </div>

        <div className="date-nav-controls">
          <button
            type="button"
            className="btn-date-nav"
            onClick={handlePrevDay}
            title="Go to Previous Day Attendance"
          >
            ◀ Prev Day
          </button>

          <div className="date-input-container">
            <input
              type="date"
              className="date-selector-input"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              title="Pick any attendance date"
            />
          </div>

          <button
            type="button"
            className="btn-date-nav"
            onClick={handleNextDay}
            title="Go to Next Day Attendance"
          >
            Next Day ▶
          </button>

          <button
            type="button"
            className={`btn-date-today ${selectedDate === getTodayStr() ? 'active' : ''}`}
            onClick={handleToday}
            title="Jump to Today's Attendance"
          >
            ⚡ Jump to Today
          </button>
        </div>
      </div>

      {/* 8 Batches Selector with 9-Students Indicator */}
      <div className="batch-navigation">
        <button
          className={`batch-pill ${selectedBatch === 'All' ? 'active' : ''}`}
          onClick={() => setSelectedBatch('All')}
        >
          <span>All Batches (1-8)</span>
          <span className="batch-pill-count">{students.length} / 72</span>
        </button>

        {BATCH_LIST.map((batch) => {
          const count = students.filter(s => normalizeBatch(s.batchNo) === normalizeBatch(batch)).length
          const isFull = count === BATCH_CAPACITY
          const isActive = normalizeBatch(selectedBatch) === normalizeBatch(batch)
          return (
            <button
              key={batch}
              className={`batch-pill ${isActive ? 'active' : ''}`}
              onClick={() => setSelectedBatch(batch)}
            >
              <span>{batch}</span>
              <span className={`batch-pill-count ${isFull ? 'full' : ''}`}>
                {batch.toLowerCase().includes('lunch') ? 'Break' : `${count}/${BATCH_CAPACITY}`}
              </span>
            </button>
          )
        })}
      </div>

      {/* Batch & Course Overview Strip */}
      <div className="batch-info-strip">
        <div className="batch-strip-item">
          <span className="strip-label">Batch:</span>
          <span className="strip-val">{selectedBatch === 'All' ? 'All 8 Batches' : selectedBatch}</span>
        </div>
        <div className="batch-strip-item">
          <span className="strip-label">Date Selected:</span>
          <span className="strip-val">{formatRelativeDate(selectedDate)}</span>
        </div>
        <div className="batch-strip-item">
          <span className="strip-label">Previous Day:</span>
          <span className="strip-val">{formatDisplayDate(prevDate)}</span>
        </div>
        <div className="batch-strip-item">
          <span className="strip-label">Course:</span>
          <span className="strip-val">{courseFilter}</span>
        </div>
        <div className="batch-strip-item">
          <span className="strip-label">Enrolled:</span>
          <span className="strip-val">{totalCount} {selectedBatch !== 'All' ? `(${totalCount === 9 ? 'Full ✅' : `${9 - totalCount} open`})` : ''}</span>
        </div>
        {students.length !== 72 && (
          <button className="btn-reset-data" onClick={handleResetToDefaultDataset} title="Reset to standard 9 students per batch">
            🔄 Reset 72 Students & Courses
          </button>
        )}
      </div>

      {/* Statistics Cards (Selected Date vs Previous Day Comparison) */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-header">
            <span>Total Enrolled</span>
            <span>👥</span>
          </div>
          <div className="stat-value stat-total">
            {totalCount}
            <span className="stat-capacity-sub">
              / {selectedBatch === 'All' ? '72' : '9'}
            </span>
          </div>
          <div className="stat-sub-info">
            <span>Capacity: 9 per batch</span>
          </div>
        </div>

        <div className="stat-card present">
          <div className="stat-header">
            <span>Present ({selectedDate === getTodayStr() ? 'Today' : 'Selected'})</span>
            <span>✅</span>
          </div>
          <div className="stat-value stat-present">{presentCount}</div>
          <div className="stat-sub-info">
            <span>Yesterday: <strong>{prevPresentCount}</strong></span>
            <span className={`trend-tag ${presentCount >= prevPresentCount ? 'up' : 'down'}`}>
              {presentCount >= prevPresentCount ? `+${presentCount - prevPresentCount}` : `${presentCount - prevPresentCount}`}
            </span>
          </div>
        </div>

        <div className="stat-card absent">
          <div className="stat-header">
            <span>Absent</span>
            <span>❌</span>
          </div>
          <div className="stat-value stat-absent">{absentCount}</div>
          <div className="stat-sub-info">
            <span>Yesterday: <strong>{prevAbsentCount}</strong></span>
          </div>
        </div>

        <div className="stat-card late">
          <div className="stat-header">
            <span>Late Arrival</span>
            <span>⏱️</span>
          </div>
          <div className="stat-value stat-late">{lateCount}</div>
          <div className="stat-sub-info">
            <span>Yesterday: <strong>{prevLateCount}</strong></span>
          </div>
        </div>

        <div className="stat-card rate">
          <div className="stat-header">
            <span>Attendance Rate</span>
            <span>📈</span>
          </div>
          <div className="stat-value stat-rate">{attendanceRate}%</div>
          <div className="stat-sub-info">
            <span>Yesterday: <strong>{prevAttendanceRate}%</strong></span>
          </div>
        </div>
      </div>

      {/* Toolbar & Filters (With Course Filter Dropdown) */}
      <div className="toolbar">
        <div className="search-filter-box">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search name, course, mobile no, receipt..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          {/* Course Filter */}
          <select
            className="select-filter"
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            title="Filter by Course"
          >
            <option value="All">🎓 All Courses ({courses.length})</option>
            {courses.map(course => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            className="select-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            title="Filter by Attendance Status on Selected Date"
          >
            <option value="All">All Status ({selectedDate === getTodayStr() ? 'Today' : selectedDate})</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Late">Late</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {isAdmin && (
            <button className="btn-secondary" onClick={handleOpenCourseModal} title="Add New Course">
              ➕ Add Course
            </button>
          )}
          <button
            className="btn-secondary"
            onClick={() => handleBulkMark('Present', selectedDate)}
            title={`Mark all in current view as Present on ${selectedDate}`}
          >
            ✅ All Present ({selectedDate === getTodayStr() ? 'Today' : selectedDate})
          </button>
          <button
            className="btn-secondary"
            onClick={() => handleBulkMark('Absent', selectedDate)}
            title={`Mark all in current view as Absent on ${selectedDate}`}
          >
            ❌ All Absent
          </button>
          <button className="btn-secondary" onClick={() => window.print()} title="Print batch-wise student list">
            🖨️ Print {selectedBatch === 'All' ? 'All Batches' : selectedBatch} List
          </button>
        </div>
      </div>

      {/* Attendance Table with Date-wise Status & Previous Attendance Column */}
      {printHeader}
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Received No</th>
              <th>Student Name</th>
              <th>Mobile Number</th>
              <th>Enrolled Course</th>
              <th>Batch No</th>
              <th>Previous Attendance (Past 5 Days)</th>
              <th>Status ({selectedDate === getTodayStr() ? 'Today' : formatDisplayDate(selectedDate)})</th>
              <th style={{ textAlign: 'right' }}>Mark for {selectedDate === getTodayStr() ? 'Today' : selectedDate}</th>
              <th style={{ textAlign: 'center' }}>
                {isAdmin ? 'Admin Actions' : 'Actions (Admin)'}
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student, index) => {
                const currentStatus = getStudentStatusOnDate(student, selectedDate)
                const prevStatus = getStudentStatusOnDate(student, prevDate)
                return (
                  <tr key={student.id}>
                    {/* Slot Number / Index */}
                    <td>
                      <span className="row-index">{index + 1}</span>
                    </td>

                    {/* Received No */}
                    <td>
                      <span className="received-chip">{student.receivedNo}</span>
                    </td>

                    {/* Student Name */}
                    <td>
                      <div className="student-name-cell">
                        <div
                          className="avatar"
                          onClick={() => handleOpenHistoryModal(student)}
                          title="Click to view full attendance history"
                          style={{ cursor: 'pointer' }}
                        >
                          {student.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <span
                            className="student-name"
                            onClick={() => handleOpenHistoryModal(student)}
                            style={{ cursor: 'pointer' }}
                            title="Click to view full attendance history"
                          >
                            {student.name}
                          </span>
                          <div className="student-doj-sub">Joined: {student.dateOfJoin}</div>
                        </div>
                      </div>
                    </td>

                    {/* Mobile Number */}
                    <td>
                      <div className="mobile-chip-cell">
                        <span className="phone-icon">📱</span>
                        <span className="phone-number-text">{student.contact || 'No mobile added'}</span>
                      </div>
                    </td>

                    {/* Course Badge */}
                    <td>
                      <span className="course-badge">
                        <span className="course-icon">🎓</span>
                        <span className="course-title">{student.course || 'General'}</span>
                      </span>
                    </td>

                    {/* Batch No */}
                    <td>
                      <span className="batch-tag">{student.batchNo}</span>
                    </td>

                    {/* --- PREVIOUS ATTENDANCE (PAST 5 DAYS & YESTERDAY) --- */}
                    <td>
                      <div className="prev-attendance-cell">
                        {/* Yesterday Status Tag */}
                        <div className="prev-day-row">
                          <span className="prev-day-label">Yesterday:</span>
                          <span className={`status-badge-mini ${prevStatus}`}>
                            {prevStatus === 'Present' ? '✅' : prevStatus === 'Absent' ? '❌' : '⏱️'} {prevStatus}
                          </span>
                        </div>

                        {/* Past 5 Days Mini Heatmap Dots */}
                        <div className="past-days-strip" title="Past 5 days timeline (Oldest to Yesterday)">
                          {past5Dates.map((pastD) => {
                            const pastStat = getStudentStatusOnDate(student, pastD)
                            return (
                              <button
                                key={pastD}
                                type="button"
                                className={`past-day-dot ${pastStat}`}
                                onClick={() => setSelectedDate(pastD)}
                                title={`${formatDisplayDate(pastD)}: ${pastStat} (Click to open date)`}
                              >
                                {pastStat.charAt(0)}
                              </button>
                            )
                          })}
                          <button
                            type="button"
                            className="btn-view-history-mini"
                            onClick={() => handleOpenHistoryModal(student)}
                            title="View Full Attendance History Log"
                          >
                            📜 History
                          </button>
                        </div>
                      </div>
                    </td>

                    {/* Status on Selected Date */}
                    <td>
                      <span className={`status-badge ${currentStatus}`}>
                        ● {currentStatus}
                      </span>
                    </td>

                    {/* Quick Mark Buttons for Selected Date */}
                    <td style={{ textAlign: 'right' }}>
                      <div className="status-buttons">
                        <button
                          className={`btn-status-toggle ${currentStatus === 'Present' ? 'active-Present' : ''}`}
                          onClick={() => handleStatusChange(student.id, 'Present', selectedDate)}
                          title={`Mark Present for ${selectedDate}`}
                        >
                          Present
                        </button>
                        <button
                          className={`btn-status-toggle ${currentStatus === 'Absent' ? 'active-Absent' : ''}`}
                          onClick={() => handleStatusChange(student.id, 'Absent', selectedDate)}
                          title={`Mark Absent for ${selectedDate}`}
                        >
                          Absent
                        </button>
                        <button
                          className={`btn-status-toggle ${currentStatus === 'Late' ? 'active-Late' : ''}`}
                          onClick={() => handleStatusChange(student.id, 'Late', selectedDate)}
                          title={`Mark Late for ${selectedDate}`}
                        >
                          Late
                        </button>
                      </div>
                    </td>

                    {/* Admin Actions: Edit & Delete (Admin Protected) */}
                    <td style={{ textAlign: 'center' }}>
                      {isAdmin ? (
                        <div className="admin-row-actions">
                          <button
                            className="btn-edit-action"
                            onClick={() => handleOpenEditModal(student)}
                            title={`Edit ${student.name}'s course, details & mobile number`}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            className="btn-delete active"
                            onClick={() => handleDeleteStudent(student)}
                            title={`Delete ${student.name} (Admin Only)`}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      ) : (
                        <button
                          className="btn-delete locked"
                          onClick={() => handleOpenLogin('🔒 Admin Access Required: Only the Admin has access to Edit or Delete student records.')}
                          title="Admin login required to edit or delete"
                        >
                          🔒 Admin Only
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })
            ) : (
              <tr>
                <td colSpan="10" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                  No students found matching your criteria in <strong>{selectedBatch}</strong> {courseFilter !== 'All' ? `(${courseFilter})` : ''} on <strong>{selectedDate}</strong>.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* --- STUDENT ATTENDANCE HISTORY MODAL --- */}
      {showHistoryModal && historyStudent && (
        <div className="modal-overlay" onClick={() => setShowHistoryModal(false)}>
          <div className="modal-content history-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-header-text">
                <h2>📜 Attendance History & Past Records</h2>
                <p className="modal-subtext">Complete date-wise attendance timeline for <strong>{historyStudent.name}</strong></p>
              </div>
              <button className="modal-close" onClick={() => setShowHistoryModal(false)}>✕</button>
            </div>

            {/* Student Quick Profile Card */}
            <div className="history-profile-card">
              <div className="history-avatar">
                {historyStudent.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
              </div>
              <div className="history-details">
                <h3 className="history-name">{historyStudent.name}</h3>
                <div className="history-meta-row">
                  <span>🎓 {historyStudent.course}</span>
                  <span>🏷️ Batch: {historyStudent.batchNo}</span>
                  <span>🧾 {historyStudent.receivedNo}</span>
                  <span>📱 {historyStudent.contact || 'No contact'}</span>
                  <span>📅 Joined: {historyStudent.dateOfJoin}</span>
                </div>
              </div>
            </div>

            {/* Attendance Performance Metrics */}
            {(() => {
              const hist = historyStudent.attendanceHistory || {}
              const allDates = Object.keys(hist).sort().reverse()
              const totalDays = allDates.length || 1
              const pCount = allDates.filter(d => hist[d] === 'Present').length
              const aCount = allDates.filter(d => hist[d] === 'Absent').length
              const lCount = allDates.filter(d => hist[d] === 'Late').length
              const rate = Math.round((pCount / totalDays) * 100)

              return (
                <div>
                  <div className="history-metrics-grid">
                    <div className="history-metric-box">
                      <span className="metric-title">Total Logged Days</span>
                      <span className="metric-val">{totalDays} Days</span>
                    </div>
                    <div className="history-metric-box present">
                      <span className="metric-title">Present Days</span>
                      <span className="metric-val">{pCount} ✅</span>
                    </div>
                    <div className="history-metric-box absent">
                      <span className="metric-title">Absent Days</span>
                      <span className="metric-val">{aCount} ❌</span>
                    </div>
                    <div className="history-metric-box late">
                      <span className="metric-title">Late Days</span>
                      <span className="metric-val">{lCount} ⏱️</span>
                    </div>
                    <div className="history-metric-box rate">
                      <span className="metric-title">Overall Attendance</span>
                      <span className="metric-val">{rate}%</span>
                    </div>
                  </div>

                  {/* Date-by-Date Log Table */}
                  <h4 className="history-log-title">📅 Date-wise Attendance Records ({totalDays} Entries)</h4>
                  <div className="history-table-wrapper">
                    <table className="history-table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Day</th>
                          <th>Status</th>
                          <th>Quick Action {isAdmin ? '(Admin)' : '(Viewer)'}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allDates.map((dateKey) => {
                          const status = hist[dateKey]
                          const isSelected = dateKey === selectedDate
                          return (
                            <tr key={dateKey} className={isSelected ? 'row-selected-date' : ''}>
                              <td>
                                <strong>{formatDisplayDate(dateKey)}</strong>
                                {dateKey === getTodayStr() && <span className="tag-today-mini">Today</span>}
                              </td>
                              <td style={{ color: 'var(--text-secondary)' }}>
                                {new Date(dateKey + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long' })}
                              </td>
                              <td>
                                <span className={`status-badge ${status}`}>
                                  ● {status}
                                </span>
                              </td>
                              <td>
                                <div className="history-actions-row">
                                  <button
                                    type="button"
                                    className="btn-select-date-jump"
                                    onClick={() => {
                                      setSelectedDate(dateKey)
                                      setShowHistoryModal(false)
                                      showToast(`🗓️ Jumped to attendance for ${formatDisplayDate(dateKey)}`, 'info')
                                    }}
                                  >
                                    View in Main Sheet ↗
                                  </button>
                                  {isAdmin && (
                                    <div className="mini-toggle-group">
                                      <button
                                        type="button"
                                        className={`btn-history-toggle ${status === 'Present' ? 'active-Present' : ''}`}
                                        onClick={() => handleStatusChange(historyStudent.id, 'Present', dateKey)}
                                      >
                                        P
                                      </button>
                                      <button
                                        type="button"
                                        className={`btn-history-toggle ${status === 'Absent' ? 'active-Absent' : ''}`}
                                        onClick={() => handleStatusChange(historyStudent.id, 'Absent', dateKey)}
                                      >
                                        A
                                      </button>
                                      <button
                                        type="button"
                                        className={`btn-history-toggle ${status === 'Late' ? 'active-Late' : ''}`}
                                        onClick={() => handleStatusChange(historyStudent.id, 'Late', dateKey)}
                                      >
                                        L
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )
            })()}

            <div className="modal-footer">
              <button type="button" className="btn-primary" onClick={() => setShowHistoryModal(false)}>
                Done / Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- ADD STUDENT MODAL (ADMIN ONLY) --- */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-header-text">
                <h2>➕ Add New Student Record</h2>
                <span className="badge-admin-mini">👑 Admin Full Access (9 per Batch)</span>
              </div>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>✕</button>
            </div>

            <form onSubmit={handleAddSubmit}>
              <div className="form-group">
                <label>Received No / Receipt No *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. REC-1013"
                  value={newStudent.receivedNo}
                  onChange={(e) => setNewStudent({ ...newStudent, receivedNo: e.target.value })}
                  required
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label>Student Full Name *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Rahul Sharma"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Select Course 🎓 *</label>
                <select
                  className="form-control"
                  value={newStudent.course}
                  onChange={(e) => setNewStudent({ ...newStudent, course: e.target.value })}
                  required
                >
                  {courses.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Mobile Number / Contact No. 📱 *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="+91 98765 00000"
                  value={newStudent.contact}
                  onChange={(e) => setNewStudent({ ...newStudent, contact: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Select Batch (8 Batches - 9 Students Max) *</label>
                <select
                  className="form-control"
                  value={newStudent.batchNo}
                  onChange={(e) => setNewStudent({ ...newStudent, batchNo: e.target.value })}
                  required
                >
                  {BATCH_LIST.map((batch) => {
                    const count = students.filter(s => s.batchNo === batch).length
                    return (
                      <option key={batch} value={batch}>
                        {batch} ({count}/{BATCH_CAPACITY} students {count >= BATCH_CAPACITY ? '- Full' : ''})
                      </option>
                    )
                  })}
                </select>
              </div>

              <div className="form-group">
                <label>Date of Join (DOJ) *</label>
                <input
                  type="date"
                  className="form-control"
                  value={newStudent.dateOfJoin}
                  onChange={(e) => setNewStudent({ ...newStudent, dateOfJoin: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Initial Attendance Status for {formatDisplayDate(selectedDate)}</label>
                <select
                  className="form-control"
                  value={newStudent.status}
                  onChange={(e) => setNewStudent({ ...newStudent, status: e.target.value })}
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Late">Late</option>
                </select>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  💾 Save Student Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- EDIT STUDENT MODAL (ADMIN ONLY) --- */}
      {showEditModal && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-header-text">
                <h2>✏️ Edit Student Details, Course & Mobile</h2>
                <span className="badge-admin-mini">👑 Admin Full Control</span>
              </div>
              <button className="modal-close" onClick={() => setShowEditModal(false)}>✕</button>
            </div>

            <form onSubmit={handleEditSubmit}>
              <div className="form-group">
                <label>Student Full Name *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Rahul Sharma"
                  value={editingStudent.name}
                  onChange={(e) => setEditingStudent({ ...editingStudent, name: e.target.value })}
                  required
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label>Enrolled Course 🎓 *</label>
                <select
                  className="form-control"
                  value={editingStudent.course}
                  onChange={(e) => setEditingStudent({ ...editingStudent, course: e.target.value })}
                  required
                >
                  {courses.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Mobile Number / Contact No. 📱 *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="+91 98765 00000"
                  value={editingStudent.contact}
                  onChange={(e) => setEditingStudent({ ...editingStudent, contact: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Received No / Receipt No *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. REC-1013"
                  value={editingStudent.receivedNo}
                  onChange={(e) => setEditingStudent({ ...editingStudent, receivedNo: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Select Batch (8 Batches) *</label>
                <select
                  className="form-control"
                  value={editingStudent.batchNo}
                  onChange={(e) => setEditingStudent({ ...editingStudent, batchNo: e.target.value })}
                  required
                >
                  {BATCH_LIST.map((batch) => {
                    const count = students.filter(s => s.batchNo === batch).length
                    return (
                      <option key={batch} value={batch}>
                        {batch} ({count}/{BATCH_CAPACITY} students)
                      </option>
                    )
                  })}
                </select>
              </div>

              <div className="form-group">
                <label>Date of Join (DOJ) *</label>
                <input
                  type="date"
                  className="form-control"
                  value={editingStudent.dateOfJoin}
                  onChange={(e) => setEditingStudent({ ...editingStudent, dateOfJoin: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Attendance Status on {formatDisplayDate(selectedDate)}</label>
                <select
                  className="form-control"
                  value={editingStudent.status}
                  onChange={(e) => setEditingStudent({ ...editingStudent, status: e.target.value })}
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Late">Late</option>
                </select>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowEditModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  💾 Update Student Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MANAGE COURSES MODAL (ADMIN ONLY) --- */}
      {showCourseModal && (
        <div className="modal-overlay" onClick={() => setShowCourseModal(false)}>
          <div className="modal-content admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-header-text">
                <h2>🎓 Course Management</h2>
                <p className="modal-subtext">Add new courses or view active curriculum</p>
              </div>
              <button className="modal-close" onClick={() => setShowCourseModal(false)}>✕</button>
            </div>

            {/* Add New Course Input */}
            <form onSubmit={handleAddNewCourse} className="add-course-inline-form">
              <div className="course-input-row">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter new course name (e.g. AI & Machine Learning)"
                  value={newCourseName}
                  onChange={(e) => setNewCourseName(e.target.value)}
                  required
                  autoFocus
                />
                <button type="submit" className="btn-primary btn-add-course">
                  ➕ Add Course
                </button>
              </div>
            </form>

            <div className="courses-list-section">
              <h3 className="course-list-title">Active Courses ({courses.length})</h3>
              <div className="courses-chips-grid">
                {courses.map((c) => {
                  const studentCount = students.filter(s => s.course === c).length
                  return (
                    <div key={c} className="course-manager-item">
                      <div className="course-manager-info">
                        <span className="course-emoji">🎓</span>
                        <div>
                          <div className="course-name-text">{c}</div>
                          <div className="course-student-count">{studentCount} Students Enrolled</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn-del-course"
                        onClick={() => handleDeleteCourse(c)}
                        title={`Delete ${c}`}
                      >
                        🗑️
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn-primary" onClick={() => setShowCourseModal(false)}>
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- ADMIN LOGIN MODAL --- */}
      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="modal-content admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-header-text">
                <h2>🔐 Admin Login</h2>
                <p className="modal-subtext">Access required to Add, Edit, or Delete students & courses</p>
              </div>
              <button className="modal-close" onClick={() => setShowLoginModal(false)}>✕</button>
            </div>

            {loginModalMessage && (
              <div className="login-prompt-alert">
                <span>{loginModalMessage}</span>
              </div>
            )}

            {/* Quick Helper / Demo Credentials Hint */}
            <div className="credentials-hint-card">
              <div className="hint-header">
                <span>💡 Default Admin Credentials</span>
                <button type="button" className="btn-fill-creds" onClick={handleFillDefaultLogin}>
                  ⚡ Auto-Fill
                </button>
              </div>
              <div className="hint-body">
                <div><strong>Username:</strong> <code>{adminCreds.username}</code></div>
                <div><strong>Password:</strong> <code>{adminCreds.password}</code></div>
              </div>
            </div>

            {loginError && (
              <div className="alert-error">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label>Admin Username *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter admin username"
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  required
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label>Admin Password *</label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-control"
                    placeholder="Enter admin password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="btn-toggle-eye"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex="-1"
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowLoginModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  🔑 Login as Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- ADMIN SETTINGS & CREDENTIALS MODAL --- */}
      {showSettingsModal && (
        <div className="modal-overlay" onClick={() => setShowSettingsModal(false)}>
          <div className="modal-content admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-header-text">
                <h2>⚙️ Admin Profile & Password Settings</h2>
                <p className="modal-subtext">Update Admin Name, Username, or Password</p>
              </div>
              <button className="modal-close" onClick={() => setShowSettingsModal(false)}>✕</button>
            </div>

            {settingsError && (
              <div className="alert-error">
                {settingsError}
              </div>
            )}

            {settingsSuccess && (
              <div className="alert-success">
                {settingsSuccess}
              </div>
            )}

            <form onSubmit={handleSaveSettings}>
              <div className="form-group">
                <label>Admin Display Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Principal / Manager / Admin"
                  value={settingsName}
                  onChange={(e) => setSettingsName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Admin Username (for Login)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. admin"
                  value={settingsUsername}
                  onChange={(e) => setSettingsUsername(e.target.value)}
                  required
                />
              </div>

              <hr className="settings-divider" />

              <div className="form-group">
                <label>Current Password * (Required to save changes)</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter current password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>New Password (Optional - leave empty to keep current)</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>

              {newPassword && (
                <div className="form-group">
                  <label>Confirm New Password *</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Re-type new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowSettingsModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  💾 Save Admin Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
export default App
