const logger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] Request: ${req.method} ${req.url}`);
    next();
};

module.exports = logger;
