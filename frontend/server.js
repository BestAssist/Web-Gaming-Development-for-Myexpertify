const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:8800",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Mock data
const mockUser = {
  _id: "mock_user_id",
  username: "TestUser",
  email: "test@example.com",
  currency: { coinType: "BTC", type: "native" },
  balance: {
    data: [
      { coinType: "BTC", type: "native", balance: 0.001 },
      { coinType: "ETH", type: "native", balance: 0.1 },
      { coinType: "USD", type: "native", balance: 1000 }
    ]
  }
};

const mockGames = [
  { id: 1, name: "Crash", status: "active" },
  { id: 2, name: "Dice", status: "active" },
  { id: 3, name: "Plinko", status: "active" },
  { id: 4, name: "Slots", status: "active" }
];

const mockCurrencies = [
  { 
    currencyName: "BTC", 
    fullName: "Bitcoin", 
    decimal: 8,
    token: "native",
    withdrawable: true,
    swapable: true,
    rate: 45000 
  },
  { 
    currencyName: "ETH", 
    fullName: "Ethereum", 
    decimal: 18,
    token: "native",
    withdrawable: true,
    swapable: true,
    rate: 3000 
  },
  { 
    currencyName: "USD", 
    fullName: "US Dollar", 
    decimal: 2,
    token: "native",
    withdrawable: true,
    swapable: false,
    rate: 1 
  }
];

// Auth middleware (mock)
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.json({ status: false, message: 'Access token required' });
  }
  
  // Mock token validation
  req.user = mockUser;
  next();
};

// API Routes
app.post('/api/auth/getAuthData', authenticateToken, (req, res) => {
  res.json({
    status: true,
    data: mockUser,
    setting: {
      sound: true,
      backgroundSound: true,
      effectSound: true,
      hotkey: true,
      animation: true,
      maxBet: 1000
    }
  });
});

app.post('/api/auth/getAvailableGames', (req, res) => {
  res.json({
    status: true,
    data: mockGames
  });
});

app.post('/api/auth/getLevelData', (req, res) => {
  res.json({
    status: true,
    data: [
      {
        level: 1,
        experience: 100,
        nextLevelExp: 500,
        rewards: [
          { type: "coins", amount: 100 },
          { type: "bonus", amount: 50 }
        ]
      },
      {
        level: 2,
        experience: 500,
        nextLevelExp: 1000,
        rewards: [
          { type: "coins", amount: 200 },
          { type: "bonus", amount: 100 }
        ]
      },
      {
        level: 3,
        experience: 1000,
        nextLevelExp: 2000,
        rewards: [
          { type: "coins", amount: 300 },
          { type: "bonus", amount: 150 }
        ]
      },
      {
        level: 4,
        experience: 2000,
        nextLevelExp: 4000,
        rewards: [
          { type: "coins", amount: 500 },
          { type: "bonus", amount: 250 }
        ]
      },
      {
        level: 5,
        experience: 4000,
        nextLevelExp: 8000,
        rewards: [
          { type: "coins", amount: 1000 },
          { type: "bonus", amount: 500 }
        ]
      }
    ]
  });
});

app.post('/api/v0/payment/getCurrencies', (req, res) => {
  res.json({
    status: true,
    data: mockCurrencies
  });
});

app.post('/api/v0/payment/deposit-address', (req, res) => {
  const { coinType, type } = req.body;
  res.json({
    status: true,
    data: {
      address: `mock_${coinType}_address_${Math.random().toString(36).substring(7)}`,
      coinType: coinType,
      type: type
    }
  });
});

app.post('/api/auth/getBetHistoryData', (req, res) => {
  res.json({
    status: true,
    data: []
  });
});

app.post('/api/auth/getBannerText', (req, res) => {
  res.json({
    status: true,
    data: [{
      text: "Welcome to Web3 Casino! 🎰",
      id: 1,
      active: true
    }]
  });
});

app.post('/api/auth/getMyBalances', authenticateToken, (req, res) => {
  res.json({
    status: true,
    data: {
      data: [
        { coinType: "BTC", type: "native", balance: 0.001 },
        { coinType: "ETH", type: "native", balance: 0.1 },
        { coinType: "USD", type: "native", balance: 1000 }
      ]
    }
  });
});

app.post('/api/auth/getPrivacyData', authenticateToken, (req, res) => {
  res.json({
    status: true,
    data: {
      privateProfile: false,
      showOnlineIndicator: true
    }
  });
});

// Google Login endpoint
app.post('/api/auth/google-login', (req, res) => {
  // Mock successful login
  res.json({
    status: true,
    token: 'mock_jwt_token_12345',
    data: mockUser,
    message: 'Login successful'
  });
});

// Email Login endpoint
app.post('/api/auth/email-login', (req, res) => {
  const { email, password } = req.body;
  
  // Mock login validation
  if (email && password) {
    res.json({
      status: true,
      token: 'mock_jwt_token_12345',
      data: mockUser,
      message: 'Login successful'
    });
  } else {
    res.json({
      status: false,
      message: 'Invalid credentials'
    });
  }
});

// Metamask Login endpoint
app.post('/api/auth/metamask-login', (req, res) => {
  res.json({
    status: true,
    token: 'mock_jwt_token_12345',
    data: mockUser,
    message: 'Metamask login successful'
  });
});

// Additional API endpoints
app.post('/api/auth/updateProfileSet', (req, res) => {
  res.json({
    status: true,
    message: 'Profile updated successfully'
  });
});

app.post('/api/auth/verifyEmailCode', (req, res) => {
  res.json({
    status: true,
    userData: mockUser,
    setting: {
      sound: true,
      backgroundSound: true,
      effectSound: true,
      hotkey: true,
      animation: true,
      maxBet: 1000
    }
  });
});

app.post('/api/auth/updateCurrency', (req, res) => {
  res.json({
    status: true,
    data: mockUser,
    message: 'Currency updated successfully'
  });
});

// Socket.IO connection
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
  
  // Mock balance update
  setInterval(() => {
    socket.emit('balanceUpdated', {
      _id: mockUser._id,
      balance: mockUser.balance
    });
  }, 30000); // Every 30 seconds
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📡 Socket.IO server ready for connections`);
});