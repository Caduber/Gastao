const express = require('express');
const router = express.Router();
const app = express();

app.get('/usuarios', (req, res) => {

    res.send('Lista de usuarios');
});