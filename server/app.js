const express = require('express');
const userRoute = require('./routes/userRoute');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use(require('./utils/cors'));

app.get("/ping", (req, res) => {
    const mongoose = require('./Db/connection');
    res.json({
        status: "alive",
        database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
        readyState: mongoose.connection.readyState
    });
});

app.use("/", userRoute);

// Serve static files from the React app in production
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../client/build')));

    app.get('*', (req, res) => {
        res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
    });
}

app.listen(process.env.PORT || 1234, (err) => {
    if (err) {
        console.log("Error in sever Staring ", err);
    } else {
        console.log("Server started .....")
    }
})