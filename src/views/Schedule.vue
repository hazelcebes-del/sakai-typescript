<script setup lang="ts">
import { DatePicker } from 'primevue';
import { ref } from "vue";

const date = ref();
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    
    <DatePicker v-model="date" />
  </div>
</template>
