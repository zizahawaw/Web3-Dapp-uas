
console.log('🚀 STARTING BACKEND SERVER...');

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`📥 [${timestamp}] ${req.method} ${req.path}`);
    next();
});

const transactionRoutes = require('./routes/transactions');

app.get('/', (req, res) => {
    res.json({ 
        message: '✅ BACKEND API IS WORKING!',
        timestamp: new Date().toISOString(),
        version: '1.0.0',
        endpoints: {
            transactions: '/api/transactions',
            transactions_by_id: '/api/transactions/:id',
            donations: 'POST /api/donations',
            stats: '/api/donations/stats'
        }
    });
});

app.use('/api/transactions', transactionRoutes);

app.post('/api/donations', transactionRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint tidak ditemukan',
        path: req.path,
        method: req.method,
        availableEndpoints: {
            health: 'GET /',
            transactions: 'GET /api/transactions',
            transaction_detail: 'GET /api/transactions/:id',
            create_donation: 'POST /api/donations',
            stats: 'GET /api/donations/stats'
        }
    });
});

app.use((err, req, res, next) => {
    console.error('❌ Server error:', err.message);
    res.status(err.status || 500).json({ 
        success: false,
        error: 'Something went wrong!',
        message: err.message
    });
});

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || 'localhost';

const server = app.listen(PORT, HOST, () => {
    console.log('\n' + '='.repeat(60));
    console.log('🎉 BACKEND SERVER RUNNING');
    console.log('='.repeat(60));
    console.log(`🌐 Server URL: http://${HOST}:${PORT}`);
    console.log('\n📡 Available Endpoints:');
    console.log(`   GET  http://${HOST}:${PORT}/                    - Health Check`);
    console.log(`   GET  http://${HOST}:${PORT}/api/transactions    - Get All Transactions`);
    console.log(`   GET  http://${HOST}:${PORT}/api/transactions/:id- Get Transaction By ID`);
    console.log(`   POST http://${HOST}:${PORT}/api/donations       - Create New Donation`);
    console.log(`   GET  http://${HOST}:${PORT}/api/donations/stats - Get Statistics`);
    console.log('='.repeat(60) + '\n');
});

process.on('SIGTERM', () => {
    console.log('🛑 SIGTERM signal received: closing HTTP server');
    server.close(() => {
        console.log('✅ HTTP server closed');
        process.exit(0);
    });
});
process.on('uncaughtException', (error) => {
    console.error('❌ Uncaught Exception:', error);
    process.exit(1);
});