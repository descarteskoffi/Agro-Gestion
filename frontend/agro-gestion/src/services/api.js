import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' }
});

export default {
  // Module Campagnes
  getCampaigns() {
    return apiClient.get('/campaigns');
  },
  createCampaign(data) {
    return apiClient.post('/campaigns', data);
  }
  // Vous ajouterez les modules "Volailles" ou "Stocks" ici plus tard
};