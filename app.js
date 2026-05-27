const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/hello', (req, res) => {
    res.json({
        imie: 'Oleksandr',
        nazwisko: 'Tsyhanenko',
        numerIndeksu: '77316'
    });
});

app.listen(port, () => {
    console.log(`Aplikacja działa pod adresem: http://localhost:${port}`);
});