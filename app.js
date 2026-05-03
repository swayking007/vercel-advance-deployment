const express = require('express');
const app = express();

const PORT = 3000;


const ENV = "production";

app.use((req, res, next) => {
    console.log(`[${ENV}] ${req.method} ${req.url}`);
    next();
});

app.get('/', (req, res) => {
    res.send("Application Deployed Successfully yepppp!!!!");
});

app.get('/status', (req, res) => {
    res.json({
        status: "running",
        environment: ENV
    });
});

app.get('/info', (req, res) => {
    res.json({
        name: "My Express App ",
        version: "1.0.0",
        author: "Swayam SAHU"
    });
});

app.use((req, res) => {
    res.status(404).send("Page Not Found");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});