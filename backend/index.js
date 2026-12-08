import { createRequire } from "module";
const require = createRequire(import.meta.url);
const dataTest = require('./data/data.json');

require('dotenv').config();

const express = require("express");

const PORT = process.env.PORT || 3001;

const app = express();
app.use(express.json());



app.listen(PORT, () => {
	console.log(`Server starting on port ${PORT}`);
});


app.get('/api', (req, res) => {
	res.json({
		message: 'Hello from backend server'
	})
});

app.get('/rrr', (req, res) => {
	res.json({
		mess: 'priv'

	})
});


app.get('/eee', (req, res) => {
	res.json({
		mess: 'hey'
	})
});

app.get('/hh', (req, res) => {
	res.json(dataTest.dataTest)

});