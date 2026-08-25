import express from 'express';

const router = express.Router();

// In-memory admin credentials store (can be configured via env or updated at runtime)
export let adminCredentials = {
  name: process.env.ADMIN_NAME || 'Administrator',
  username: process.env.ADMIN_USERNAME || 'admin',
  password: process.env.ADMIN_PASSWORD || 'admin123',
  token: 'admin-secret-token-' + Date.now()
};

// Middleware to verify admin token in requests
export const verifyAdminToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Admin authentication required.'
    });
  }

  const token = authHeader.split(' ')[1];
  if (token !== adminCredentials.token) {
    return res.status(403).json({
      success: false,
      message: 'Forbidden: Invalid or expired admin session token.'
    });
  }

  next();
};

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username and password are required.'
    });
  }

  if (
    username.trim() === adminCredentials.username &&
    password === adminCredentials.password
  ) {
    // Refresh token on login
    adminCredentials.token = 'admin-secret-token-' + Date.now();

    return res.json({
      success: true,
      message: 'Admin login successful!',
      user: {
        name: adminCredentials.name,
        username: adminCredentials.username,
        role: 'admin'
      },
      token: adminCredentials.token
    });
  }

  return res.status(401).json({
    success: false,
    message: 'Invalid Admin username or password.'
  });
});

// GET /api/auth/verify
router.get('/verify', (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    if (token === adminCredentials.token) {
      return res.json({
        success: true,
        isAdmin: true,
        user: {
          name: adminCredentials.name,
          username: adminCredentials.username,
          role: 'admin'
        }
      });
    }
  }

  return res.json({
    success: true,
    isAdmin: false
  });
});

// PUT /api/auth/update-credentials (Protected: Only Admin can update)
router.put('/update-credentials', verifyAdminToken, (req, res) => {
  const { name, newUsername, newPassword, currentPassword } = req.body;

  if (currentPassword !== adminCredentials.password) {
    return res.status(400).json({
      success: false,
      message: 'Incorrect current password provided.'
    });
  }

  if (name && name.trim()) {
    adminCredentials.name = name.trim();
  }
  if (newUsername && newUsername.trim()) {
    adminCredentials.username = newUsername.trim();
  }
  if (newPassword && newPassword.trim()) {
    adminCredentials.password = newPassword.trim();
  }

  // Refresh token
  adminCredentials.token = 'admin-secret-token-' + Date.now();

  res.json({
    success: true,
    message: 'Admin credentials updated successfully!',
    user: {
      name: adminCredentials.name,
      username: adminCredentials.username,
      role: 'admin'
    },
    token: adminCredentials.token
  });
});

export default router;
