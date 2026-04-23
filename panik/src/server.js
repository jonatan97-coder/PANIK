const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Koneksi ke database MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',         // Sesuaikan dengan username MySQL Anda
  password: '',         // Sesuaikan dengan password MySQL Anda
  database: 'monitoring_iot',
});

db.connect((err) => {
  if (err) throw err;
  console.log('Terhubung ke database MySQL');
});

// Endpoint untuk menyimpan data sensor
app.post('/api/sensor', (req, res) => {
  const { type, status } = req.body;
  const query = 'INSERT INTO sensor_data (type, status) VALUES (?, ?)';
  db.query(query, [type, status], (err, result) => {
    if (err) {
      res.status(500).send('Error saving data');
    } else {
      res.status(200).send('Data saved successfully');
    }
  });
});

// Menjalankan server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
