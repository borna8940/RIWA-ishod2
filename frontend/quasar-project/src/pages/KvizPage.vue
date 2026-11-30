<template>
  <q-page class="flex flex-center">
    <div class="column items-center">
      <h2>NASLOV</h2>

      <q-btn
        class="q-mt-md"
        color="primary"
        to="/index"
        label="Vrati se na homepage"
        no-caps
      />
  <div class="q-pa-md">
    <q-date v-model="date" landscape />
  </div>



    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const date = ref('2026/11/30')
</script>