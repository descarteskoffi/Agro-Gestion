import { createRouter, createWebHistory } from 'vue-router';
import Dashboard from '../views/Dashboard.vue';

const routes = [
  { path: '/', name: 'Dashboard', component: Dashboard },
  { 
    path: '/campaigns', 
    name: 'Campaigns', 
    component: () => import('../views/campaigns/CampaignList.vue') // Lazy loading (mieux pour la performance)
  },
  { 
    path: '/campaigns/add', 
    name: 'AddCampaign', 
    component: () => import('../views/campaigns/AddCampaign.vue') 
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;