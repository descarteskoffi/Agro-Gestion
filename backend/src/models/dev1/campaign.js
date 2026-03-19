import mongoose from 'mongoose';

const campaignSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  departement: { type: String, enum: ['Volaille', 'Bétail', 'Pisciculture'] },
  dateDebut: { type: Date, default: Date.now },
  statut: { type: String, default: 'En préparation' }
});


const Campaign = mongoose.model('Campaign', campaignSchema);
export default Campaign;