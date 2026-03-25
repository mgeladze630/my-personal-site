const express = require('express');
const app = express();
const PORT = 8080;


app.get('/', (req, res) => {
    res.send('მოგესალმებით ჩემს პირად გვერდზე');
});


app.get('/skills', (req, res) => {
    res.send('<ul><li>JavaScript</li><li>Node.js</li><li>Express</li></ul>');
});


app.get('/contact', (req, res) => {
    res.send('contact: email@example.com');
});

app.use((req, res) => {
    res.status(404).send('გვერდი არ არსებობს');
});


app.listen(PORT, () => {
    console.log(`listen port ${PORT}`);
});