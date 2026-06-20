//loading environment variables from .env file
require('dotenv').config();

//import all dependencies
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const config = require('./config');

//Validate configuration
try
{
    config.validate();
    console.log('Configuration validated successfully.');
}
catch (error)
{
    console.error('Configuration validation failed:', error.message);
    process.exit(1);
}

//Intialize express app
const app = express();

//Middleware

//Security headers
app.use(helmet()); 

//Enable CORS: Allows frontend to make requests to the backend(API)
app.use(cors(
    {
        origin: process.env.NODE_ENV === 'development'
        ? 'http://localhost:5173' // Allow requests from Vite dev server in development
        : 'https://playlist-sync.vercel.app', // Allow requests from the deployed frontend in production
        credentials: true, // Allow cookies to be sent with requests
    }
));

//Logging HTTP requests
app.use(morgan('dev')); 

//Parse incoming JSON requests/bodies
app.use(express.json());

//Parse incoming URL-encoded requests/bodies
app.use(express.urlencoded({ extended: true }));

//Routes

//import routes
const routes = require('./routes');

// Mount routes
app.use('/api', routes);

// Health Check Endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: config.env
    });
});

//404 Handler
app.use((req, res) => {
    res.status(404).json({
         error: 'Not Found',
         path: req.originalUrl
        });
});

//Error Handler
app.use((err, req, res) => {
    console.error('Error:', err.stack);

    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';
    
    res.status(500).json({
        error: message,
        ...(config.env === 'development' && { stack: err.stack }) // Include stack trace in development only
    });
});

//Start the server

const PORT = config.port;

const server = app.listen(PORT, () => {

    console.log(`Server is running on port http://${PORT} in ${config.env} mode.`);
    console.log(`Health check available at http://localhost:${PORT}/health`);
});

//Graceful shutdown
process.on('SIGINT', () => {

    console.log('SIGINT signal received: closing HTTP server');
    server.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
    });
});

module.exports = app;

