<script setup>
import { ref } from 'vue';
import api from '@/services/api';
import BaseButton from '../../components/common/BaseButton.vue'; // Composant réutilisable

const form = ref({ nom: '', departement: 'Volaille' });

const submit = async () => {
  await api.createCampaign(form.value);
  alert('Campagne lancée !');
};
</script>

<template>
  <div class="p-6">
    <h1 class="text-xl font-bold">Lancer une campagne</h1>
    <form @submit.prevent="submit">
      <BaseButton type="submit">Enregistrer</BaseButton>
    </form>
  </div>
</template>