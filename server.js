const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors()); 
app.use(express.json()); 

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ LIVE DATABASE CONNECT HO GYA HAI! 🎉"))
  .catch(err => console.log("❌ Database connection mein error hai: ", err));

// Client Schema
const clientSchema = new mongoose.Schema({
    name: String, addr: String, firm: String, zone: String, instBy: String,
    sw: String, pModel: String, pScheme: String, key: String, dicom: String,
    sid: String, instType: String, regDate: String, rawDate: String, addedBy: String
});
const Client = mongoose.model('Client', clientSchema);

// Test Route
app.get('/', (req, res) => {
    res.json({ message: "VMS Server is running perfectly!" });
});

// Register API
app.post('/api/clients/register', async (req, res) => {
    console.log("👉 FRONTEND SE NAYA PARCEL (DATA) AAYA: ", req.body.name); // Yeh terminal par batayega ki data aaya
    try {
        const newClient = new Client(req.body);
        await newClient.save();
        console.log("✅ DATA CLOUD GODOWN MEIN SAVE HO GAYA!"); // Yeh batayega ki Atlas mein chala gaya
        res.status(201).json({ message: "Data Database mein save ho gaya! 🚀" });
    } catch (error) {
        console.log("❌ ERROR AAYA: ", error);
        res.status(500).json({ error: "Data save nahi ho paya" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));