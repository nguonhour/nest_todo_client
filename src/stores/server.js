const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PATCH', 'DELETE']
}));

app.use(express.json());

app.listen(3100, () => console.log('Server running on port 3100'));