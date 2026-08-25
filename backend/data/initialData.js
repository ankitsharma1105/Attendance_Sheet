export const BATCH_CAPACITY = 9;

export const BATCHES = [
  "Basic-IT",
  "Data Science",
  "Advanced Excel",
  "Tally",
  "Big Byte",
  "Digital Marketing",
  "Cyber Security",
  "Web Development"
];

export const COURSES = [
  "Basic-IT Skills",
  "Data Science & AI",
  "Advanced Excel & Analytics",
  "Tally Prime & GST",
  "Big Byte Programming",
  "Digital Marketing & SEO",
  "Cyber Security & Ethical Hacking",
  "Web Development"
];

export let studentsData = [
  // --- Basic-IT (9 Students) ---
  { id: "STU-001", receivedNo: "REC-1001", name: "Aarav Sharma", course: "Basic-IT Skills", batchNo: "Basic-IT", dateOfJoin: "2025-01-10", contact: "+91 98765 43210", status: "Present" },
  { id: "STU-002", receivedNo: "REC-1002", name: "Ananya Verma", course: "Basic-IT Skills", batchNo: "Basic-IT", dateOfJoin: "2025-01-12", contact: "+91 98765 43211", status: "Present" },
  { id: "STU-003", receivedNo: "REC-1003", name: "Devendra Yadav", course: "Basic-IT Skills", batchNo: "Basic-IT", dateOfJoin: "2025-01-14", contact: "+91 98765 43212", status: "Present" },
  { id: "STU-004", receivedNo: "REC-1004", name: "Divya Joshi", course: "Basic-IT Skills", batchNo: "Basic-IT", dateOfJoin: "2025-01-15", contact: "+91 98765 43213", status: "Present" },
  { id: "STU-005", receivedNo: "REC-1005", name: "Gaurav Tiwari", course: "Basic-IT Skills", batchNo: "Basic-IT", dateOfJoin: "2025-01-18", contact: "+91 98765 43214", status: "Late" },
  { id: "STU-006", receivedNo: "REC-1006", name: "Harshita Jain", course: "Basic-IT Skills", batchNo: "Basic-IT", dateOfJoin: "2025-01-20", contact: "+91 98765 43215", status: "Present" },
  { id: "STU-007", receivedNo: "REC-1007", name: "Ishan Bansal", course: "Basic-IT Skills", batchNo: "Basic-IT", dateOfJoin: "2025-01-22", contact: "+91 98765 43216", status: "Absent" },
  { id: "STU-008", receivedNo: "REC-1008", name: "Jatin Kapoor", course: "Basic-IT Skills", batchNo: "Basic-IT", dateOfJoin: "2025-01-25", contact: "+91 98765 43217", status: "Present" },
  { id: "STU-009", receivedNo: "REC-1009", name: "Khushi Agarwal", course: "Basic-IT Skills", batchNo: "Basic-IT", dateOfJoin: "2025-01-28", contact: "+91 98765 43218", status: "Present" },

  // --- Data Science (9 Students) ---
  { id: "STU-010", receivedNo: "REC-1010", name: "Rohan Gupta", course: "Data Science & AI", batchNo: "Data Science", dateOfJoin: "2025-01-15", contact: "+91 98765 43219", status: "Absent" },
  { id: "STU-011", receivedNo: "REC-1011", name: "Priya Patel", course: "Data Science & AI", batchNo: "Data Science", dateOfJoin: "2025-01-18", contact: "+91 98765 43220", status: "Late" },
  { id: "STU-012", receivedNo: "REC-1012", name: "Kunal Singhal", course: "Data Science & AI", batchNo: "Data Science", dateOfJoin: "2025-01-20", contact: "+91 98765 43221", status: "Present" },
  { id: "STU-013", receivedNo: "REC-1013", name: "Lavanya Rao", course: "Data Science & AI", batchNo: "Data Science", dateOfJoin: "2025-01-22", contact: "+91 98765 43222", status: "Present" },
  { id: "STU-014", receivedNo: "REC-1014", name: "Manan Bhatia", course: "Data Science & AI", batchNo: "Data Science", dateOfJoin: "2025-01-25", contact: "+91 98765 43223", status: "Present" },
  { id: "STU-015", receivedNo: "REC-1015", name: "Nandini Sen", course: "Data Science & AI", batchNo: "Data Science", dateOfJoin: "2025-01-28", contact: "+91 98765 43224", status: "Present" },
  { id: "STU-016", receivedNo: "REC-1016", name: "Omkar Deshmukh", course: "Data Science & AI", batchNo: "Data Science", dateOfJoin: "2025-02-01", contact: "+91 98765 43225", status: "Present" },
  { id: "STU-017", receivedNo: "REC-1017", name: "Payal Choudhary", course: "Data Science & AI", batchNo: "Data Science", dateOfJoin: "2025-02-03", contact: "+91 98765 43226", status: "Absent" },
  { id: "STU-018", receivedNo: "REC-1018", name: "Rahul Mehra", course: "Data Science & AI", batchNo: "Data Science", dateOfJoin: "2025-02-05", contact: "+91 98765 43227", status: "Present" },

  // --- Advanced Excel (9 Students) ---
  { id: "STU-019", receivedNo: "REC-1019", name: "Vikram Singh", course: "Advanced Excel & Analytics", batchNo: "Advanced Excel", dateOfJoin: "2025-02-01", contact: "+91 98765 43228", status: "Present" },
  { id: "STU-020", receivedNo: "REC-1020", name: "Sneha Reddy", course: "Advanced Excel & Analytics", batchNo: "Advanced Excel", dateOfJoin: "2025-02-05", contact: "+91 98765 43229", status: "Present" },
  { id: "STU-021", receivedNo: "REC-1021", name: "Ritu Saxena", course: "Advanced Excel & Analytics", batchNo: "Advanced Excel", dateOfJoin: "2025-02-07", contact: "+91 98765 43230", status: "Late" },
  { id: "STU-022", receivedNo: "REC-1022", name: "Sahil Merchant", course: "Advanced Excel & Analytics", batchNo: "Advanced Excel", dateOfJoin: "2025-02-10", contact: "+91 98765 43231", status: "Present" },
  { id: "STU-023", receivedNo: "REC-1023", name: "Tanvi Kulkarni", course: "Advanced Excel & Analytics", batchNo: "Advanced Excel", dateOfJoin: "2025-02-12", contact: "+91 98765 43232", status: "Present" },
  { id: "STU-024", receivedNo: "REC-1024", name: "Ujjwal Pandey", course: "Advanced Excel & Analytics", batchNo: "Advanced Excel", dateOfJoin: "2025-02-15", contact: "+91 98765 43233", status: "Present" },
  { id: "STU-025", receivedNo: "REC-1025", name: "Vaishnavi Das", course: "Advanced Excel & Analytics", batchNo: "Advanced Excel", dateOfJoin: "2025-02-18", contact: "+91 98765 43234", status: "Absent" },
  { id: "STU-026", receivedNo: "REC-1026", name: "Varun Sethi", course: "Advanced Excel & Analytics", batchNo: "Advanced Excel", dateOfJoin: "2025-02-20", contact: "+91 98765 43235", status: "Present" },
  { id: "STU-027", receivedNo: "REC-1027", name: "Yashraj Chauhan", course: "Advanced Excel & Analytics", batchNo: "Advanced Excel", dateOfJoin: "2025-02-22", contact: "+91 98765 43236", status: "Present" },

  // --- Tally (9 Students) ---
  { id: "STU-028", receivedNo: "REC-1028", name: "Karan Malhotra", course: "Tally Prime & GST", batchNo: "Tally", dateOfJoin: "2025-02-10", contact: "+91 98765 43237", status: "Present" },
  { id: "STU-029", receivedNo: "REC-1029", name: "Aakash Chopra", course: "Tally Prime & GST", batchNo: "Tally", dateOfJoin: "2025-02-12", contact: "+91 98765 43238", status: "Present" },
  { id: "STU-030", receivedNo: "REC-1030", name: "Bhavna Mishra", course: "Tally Prime & GST", batchNo: "Tally", dateOfJoin: "2025-02-14", contact: "+91 98765 43239", status: "Present" },
  { id: "STU-031", receivedNo: "REC-1031", name: "Chetan Ahluwalia", course: "Tally Prime & GST", batchNo: "Tally", dateOfJoin: "2025-02-16", contact: "+91 98765 43240", status: "Late" },
  { id: "STU-032", receivedNo: "REC-1032", name: "Dolly Goswami", course: "Tally Prime & GST", batchNo: "Tally", dateOfJoin: "2025-02-18", contact: "+91 98765 43241", status: "Present" },
  { id: "STU-033", receivedNo: "REC-1033", name: "Ekansh Mittal", course: "Tally Prime & GST", batchNo: "Tally", dateOfJoin: "2025-02-20", contact: "+91 98765 43242", status: "Present" },
  { id: "STU-034", receivedNo: "REC-1034", name: "Fatima Sheikh", course: "Tally Prime & GST", batchNo: "Tally", dateOfJoin: "2025-02-22", contact: "+91 98765 43243", status: "Absent" },
  { id: "STU-035", receivedNo: "REC-1035", name: "Girish Nambiar", course: "Tally Prime & GST", batchNo: "Tally", dateOfJoin: "2025-02-25", contact: "+91 98765 43244", status: "Present" },
  { id: "STU-036", receivedNo: "REC-1036", name: "Himani Rawat", course: "Tally Prime & GST", batchNo: "Tally", dateOfJoin: "2025-02-28", contact: "+91 98765 43245", status: "Present" },

  // --- Big Byte (9 Students) ---
  { id: "STU-037", receivedNo: "REC-1037", name: "Meera Nair", course: "Big Byte Programming", batchNo: "Big Byte", dateOfJoin: "2025-02-14", contact: "+91 98765 43246", status: "Absent" },
  { id: "STU-038", receivedNo: "REC-1038", name: "Inderjeet Soni", course: "Big Byte Programming", batchNo: "Big Byte", dateOfJoin: "2025-02-16", contact: "+91 98765 43247", status: "Present" },
  { id: "STU-039", receivedNo: "REC-1039", name: "Juhi Chawla", course: "Big Byte Programming", batchNo: "Big Byte", dateOfJoin: "2025-02-18", contact: "+91 98765 43248", status: "Present" },
  { id: "STU-040", receivedNo: "REC-1040", name: "Kartik Aryan", course: "Big Byte Programming", batchNo: "Big Byte", dateOfJoin: "2025-02-20", contact: "+91 98765 43249", status: "Present" },
  { id: "STU-041", receivedNo: "REC-1041", name: "Leela Samson", course: "Big Byte Programming", batchNo: "Big Byte", dateOfJoin: "2025-02-22", contact: "+91 98765 43250", status: "Late" },
  { id: "STU-042", receivedNo: "REC-1042", name: "Madhavan Pillai", course: "Big Byte Programming", batchNo: "Big Byte", dateOfJoin: "2025-02-25", contact: "+91 98765 43251", status: "Present" },
  { id: "STU-043", receivedNo: "REC-1043", name: "Neha Kakkar", course: "Big Byte Programming", batchNo: "Big Byte", dateOfJoin: "2025-02-28", contact: "+91 98765 43252", status: "Present" },
  { id: "STU-044", receivedNo: "REC-1044", name: "Onkar Prasad", course: "Big Byte Programming", batchNo: "Big Byte", dateOfJoin: "2025-03-01", contact: "+91 98765 43253", status: "Present" },
  { id: "STU-045", receivedNo: "REC-1045", name: "Parineeti Goyal", course: "Big Byte Programming", batchNo: "Big Byte", dateOfJoin: "2025-03-03", contact: "+91 98765 43254", status: "Absent" },

  // --- Digital Marketing (9 Students) ---
  { id: "STU-046", receivedNo: "REC-1046", name: "Kabir Khan", course: "Digital Marketing & SEO", batchNo: "Digital Marketing", dateOfJoin: "2025-03-01", contact: "+91 98765 43255", status: "Present" },
  { id: "STU-047", receivedNo: "REC-1047", name: "Qasim Rizvi", course: "Digital Marketing & SEO", batchNo: "Digital Marketing", dateOfJoin: "2025-03-03", contact: "+91 98765 43256", status: "Present" },
  { id: "STU-048", receivedNo: "REC-1048", name: "Rashmi Desai", course: "Digital Marketing & SEO", batchNo: "Digital Marketing", dateOfJoin: "2025-03-05", contact: "+91 98765 43257", status: "Present" },
  { id: "STU-049", receivedNo: "REC-1049", name: "Sameer Kochhar", course: "Digital Marketing & SEO", batchNo: "Digital Marketing", dateOfJoin: "2025-03-07", contact: "+91 98765 43258", status: "Late" },
  { id: "STU-050", receivedNo: "REC-1050", name: "Tanisha Roy", course: "Digital Marketing & SEO", batchNo: "Digital Marketing", dateOfJoin: "2025-03-09", contact: "+91 98765 43259", status: "Present" },
  { id: "STU-051", receivedNo: "REC-1051", name: "Utkarsh Shukla", course: "Digital Marketing & SEO", batchNo: "Digital Marketing", dateOfJoin: "2025-03-11", contact: "+91 98765 43260", status: "Present" },
  { id: "STU-052", receivedNo: "REC-1052", name: "Vidya Balan", course: "Digital Marketing & SEO", batchNo: "Digital Marketing", dateOfJoin: "2025-03-13", contact: "+91 98765 43261", status: "Present" },
  { id: "STU-053", receivedNo: "REC-1053", name: "Wasim Akram", course: "Digital Marketing & SEO", batchNo: "Digital Marketing", dateOfJoin: "2025-03-15", contact: "+91 98765 43262", status: "Absent" },
  { id: "STU-054", receivedNo: "REC-1054", name: "Yamini Krishnamurthy", course: "Digital Marketing & SEO", batchNo: "Digital Marketing", dateOfJoin: "2025-03-17", contact: "+91 98765 43263", status: "Present" },

  // --- Cyber Security (9 Students) ---
  { id: "STU-055", receivedNo: "REC-1055", name: "Ishita Joshi", course: "Cyber Security & Ethical Hacking", batchNo: "Cyber Security", dateOfJoin: "2025-03-05", contact: "+91 98765 43264", status: "Late" },
  { id: "STU-056", receivedNo: "REC-1056", name: "Zeeshan Siddiqui", course: "Cyber Security & Ethical Hacking", batchNo: "Cyber Security", dateOfJoin: "2025-03-07", contact: "+91 98765 43265", status: "Present" },
  { id: "STU-057", receivedNo: "REC-1057", name: "Aman Preet Singh", course: "Cyber Security & Ethical Hacking", batchNo: "Cyber Security", dateOfJoin: "2025-03-09", contact: "+91 98765 43266", status: "Present" },
  { id: "STU-058", receivedNo: "REC-1058", name: "Barkha Dutt", course: "Cyber Security & Ethical Hacking", batchNo: "Cyber Security", dateOfJoin: "2025-03-11", contact: "+91 98765 43267", status: "Present" },
  { id: "STU-059", receivedNo: "REC-1059", name: "Chirag Paswan", course: "Cyber Security & Ethical Hacking", batchNo: "Cyber Security", dateOfJoin: "2025-03-13", contact: "+91 98765 43268", status: "Present" },
  { id: "STU-060", receivedNo: "REC-1060", name: "Deepa Karmakar", course: "Cyber Security & Ethical Hacking", batchNo: "Cyber Security", dateOfJoin: "2025-03-15", contact: "+91 98765 43269", status: "Present" },
  { id: "STU-061", receivedNo: "REC-1061", name: "Ehsaan Noorani", course: "Cyber Security & Ethical Hacking", batchNo: "Cyber Security", dateOfJoin: "2025-03-17", contact: "+91 98765 43270", status: "Absent" },
  { id: "STU-062", receivedNo: "REC-1062", name: "Farhan Akhtar", course: "Cyber Security & Ethical Hacking", batchNo: "Cyber Security", dateOfJoin: "2025-03-19", contact: "+91 98765 43271", status: "Present" },
  { id: "STU-063", receivedNo: "REC-1063", name: "Geeta Phogat", course: "Cyber Security & Ethical Hacking", batchNo: "Cyber Security", dateOfJoin: "2025-03-21", contact: "+91 98765 43272", status: "Late" },

  // --- Web Development (9 Students) ---
  { id: "STU-064", receivedNo: "REC-1064", name: "Aditya Roy", course: "Web Development", batchNo: "Web Development", dateOfJoin: "2025-03-10", contact: "+91 98765 43273", status: "Present" },
  { id: "STU-065", receivedNo: "REC-1065", name: "Pooja Hegde", course: "Web Development", batchNo: "Web Development", dateOfJoin: "2025-03-12", contact: "+91 98765 43274", status: "Present" },
  { id: "STU-066", receivedNo: "REC-1066", name: "Hardik Pandya", course: "Web Development", batchNo: "Web Development", dateOfJoin: "2025-03-14", contact: "+91 98765 43275", status: "Present" },
  { id: "STU-067", receivedNo: "REC-1067", name: "Illeana DCruz", course: "Web Development", batchNo: "Web Development", dateOfJoin: "2025-03-16", contact: "+91 98765 43276", status: "Present" },
  { id: "STU-068", receivedNo: "REC-1068", name: "Jaideep Ahlawat", course: "Web Development", batchNo: "Web Development", dateOfJoin: "2025-03-18", contact: "+91 98765 43277", status: "Late" },
  { id: "STU-069", receivedNo: "REC-1069", name: "Kriti Sanon", course: "Web Development", batchNo: "Web Development", dateOfJoin: "2025-03-20", contact: "+91 98765 43278", status: "Present" },
  { id: "STU-070", receivedNo: "REC-1070", name: "Lokesh Rahul", course: "Web Development", batchNo: "Web Development", dateOfJoin: "2025-03-22", contact: "+91 98765 43279", status: "Absent" },
  { id: "STU-071", receivedNo: "REC-1071", name: "Mithali Raj", course: "Web Development", batchNo: "Web Development", dateOfJoin: "2025-03-24", contact: "+91 98765 43280", status: "Present" },
  { id: "STU-072", receivedNo: "REC-1072", name: "Neeraj Chopra", course: "Web Development", batchNo: "Web Development", dateOfJoin: "2025-03-26", contact: "+91 98765 43281", status: "Present" }
];

export let attendanceRecords = [];
