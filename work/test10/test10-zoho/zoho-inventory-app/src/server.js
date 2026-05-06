const express = require('express');
const bodyParser = require('body-parser');
const contactsRoute = require('./routes/contacts');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static('public'));

app.use('/zoho/contacts', contactsRoute);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});