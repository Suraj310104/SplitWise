const url = require('../utils/env');
const mongoose = require('mongoose');

mongoose.connect(url.mongo);

mongoose.connection.on('open', () => {
    console.log("connected to database");
})

mongoose.connection.on('error', (err) => {
    console.error("Database connection error:", err);
});

module.exports = mongoose;