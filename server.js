const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Duniya ke kisi bhi browser/Netlify se data aane jaane dega
app.use(cors({ origin: '*' })); 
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

// ============================================================
// 1. DATA SAVE KARNE KA ROUTE (POST)
// ============================================================
app.post('/api/clients/register', async (req, res) => {
    console.log("👉 FRONTEND SE NAYA PARCEL (DATA) AAYA: ", req.body.name);
    try {
        const newClient = new Client(req.body);
        await newClient.save();
        console.log("✅ DATA CLOUD GODOWN MEIN SAVE HO GAYA!");
        res.status(201).json({ message: "Data Database mein save ho gaya! 🚀" });
    } catch (error) {
        console.log("❌ ERROR AAYA: ", error);
        res.status(500).json({ error: "Data save nahi ho paya" });
    }
});

// ============================================================
// 2. DATA WAPAS FRONTEND PAR BHEJNE KA ROUTE (GET) -> YEH MISSING THA
// ============================================================
app.get('/api/clients', async (req, res) => {
    try {
        const allClients = await Client.find(); // Database se saare clients uthayega
        res.status(200).json(allClients); // Frontend ko list bhej dega
    } catch (error) {
        console.log("❌ DATA LAANE MEIN ERROR: ", error);
        res.status(500).json({ error: "Data fetch nahi ho paya" });
    }
});

// Server Listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));