<template>
  <div class="error-container">
    <div class="error-content">
      <h1>401</h1>
      <p>Unauthorized</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<style scoped>
.error-container {
  display: flex;
  justify-content: center;
  align-items: center;
   height: calc(100vh - 253px);
  background-color: #f8f9fa;
}

.error-content {
  text-align: center;
}
</style>