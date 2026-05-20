const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Database connected"))
  .catch(err => console.log("Database connection error: ", err));

const clientSchema = new mongoose.Schema({
    name: String, addr: String, firm: String, zone: String, instBy: String,
    sw: String, pModel: String, pScheme: String, key: String, dicom: String,
    sid: String, instType: String, regDate: String, rawDate: String, addedBy: String
});
const Client = mongoose.model('Client', clientSchema);

const userSchema = new mongoose.Schema({
    user: String, pass: String, role: String
});
const User = mongoose.model('User', userSchema);

const dealerSchema = new mongoose.Schema({
    id: String, name: String, city: String, zone: String, addr: String, phone: String
});
const Dealer = mongoose.model('Dealer', dealerSchema);

const vaultSchema = new mongoose.Schema({
    sw: String, key: String
});
const Vault = mongoose.model('Vault', vaultSchema);

app.get('/', (req, res) => {
    res.json({ message: "Server is running" });
});

app.post('/api/clients/register', async (req, res) => {
    try {
        const newClient = new Client(req.body);
        await newClient.save();
        res.status(201).json({ message: "Client saved successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to save client" });
    }
});

app.get('/api/clients', async (req, res) => {
    try {
        const allClients = await Client.find();
        res.status(200).json(allClients);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch clients" });
    }
});

app.delete('/api/clients/:id', async (req, res) => {
    try {
        const deletedClient = await Client.findByIdAndDelete(req.params.id);
        if (!deletedClient) return res.status(404).json({ error: "Client not found" });
        res.status(200).json({ message: "Client deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete client" });
    }
});

app.post('/api/users', async (req, res) => {
    try {
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error: "Failed to save user" });
    }
});

app.get('/api/users', async (req, res) => {
    try {
        const allUsers = await User.find();
        res.status(200).json(allUsers);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch users" });
    }
});

app.put('/api/users/:id', async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: "Failed to update user" });
    }
});

app.delete('/api/users/:id', async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "User deleted" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete user" });
    }
});

app.post('/api/dealers', async (req, res) => {
    try {
        const newDealer = new Dealer(req.body);
        await newDealer.save();
        res.status(201).json(newDealer);
    } catch (error) {
        res.status(500).json({ error: "Failed to save dealer" });
    }
});

app.get('/api/dealers', async (req, res) => {
    try {
        const allDealers = await Dealer.find();
        res.status(200).json(allDealers);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch dealers" });
    }
});

app.put('/api/dealers/:id', async (req, res) => {
    try {
        const updatedDealer = await Dealer.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updatedDealer);
    } catch (error) {
        res.status(500).json({ error: "Failed to update dealer" });
    }
});

app.delete('/api/dealers/:id', async (req, res) => {
    try {
        await Dealer.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Dealer deleted" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete dealer" });
    }
});

app.post('/api/vault', async (req, res) => {
    try {
        const keysToInsert = req.body.keys; 
        await Vault.insertMany(keysToInsert);
        res.status(201).json({ message: "Keys added to vault" });
    } catch (error) {
        res.status(500).json({ error: "Failed to save keys" });
    }
});

app.get('/api/vault', async (req, res) => {
    try {
        const allKeys = await Vault.find();
        res.status(200).json(allKeys);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch keys" });
    }
});

app.delete('/api/vault/clear', async (req, res) => {
    try {
        await Vault.deleteMany({});
        res.status(200).json({ message: "Vault cleared" });
    } catch (error) {
        res.status(500).json({ error: "Failed to clear vault" });
    }
});

app.delete('/api/vault/:key', async (req, res) => {
    try {
        await Vault.findOneAndDelete({ key: req.params.key });
        res.status(200).json({ message: "Key removed" });
    } catch (error) {
        res.status(500).json({ error: "Failed to remove key" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));