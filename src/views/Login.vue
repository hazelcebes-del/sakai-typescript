<script setup lang="ts">
import SignIn from '../components/auth/SignInForm.vue';
import authService from '../services/api/authService';

authService.login
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <!-- Image -->
    <img src="../assets/login-picture.png" alt="Banner" class="h-dvh object-cover hidden lg:block" loading="lazy" />
    <!-- Auth Form -->
    <SignIn />
  </div>
</template>