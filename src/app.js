const express = require('express');
const EmailController = require('./controller');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.post('/api/email/send', EmailController.sendEmail);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); 