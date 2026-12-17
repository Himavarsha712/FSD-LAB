const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Name: Himavarsha\nRoll No: 24WH1A0569\nWelcome to User Login System');
});

app.post('/login', (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    if (username === 'admin' && password === '1234') {
        res.send('Himavarsha_24WH1A0569\nLogin Successful');
    }
    else {
        res.send('Himavarsha_24WH1A0569\nInvalid Username or Password');
    }

});

app.listen(3000, () => {
    console.log('Server running at port http://localhost:3000');
});
