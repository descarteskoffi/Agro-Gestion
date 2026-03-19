import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Campaign from './models/campaign.js';

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); 

// Nos routes
app.get('/', (req, res) => {
  res.send('API Agro-gestion en ligne ');
});

// Route pour créer une campagne (POST)
app.post('/api/campaigns', async (req, res) => {
  try {
    const newCampaign = new Campaign(req.body);
    const savedCampaign = await newCampaign.save();
    res.status(201).json(savedCampaign);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Route pour récupérer toutes les campagnes (GET)
app.get('/api/campaigns', async (req, res) => {
  try {
    const campaigns = await Campaign.find();
    res.json(campaigns);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default app;