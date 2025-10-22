<script setup lang="ts">
import { ref } from 'vue';
import { useToast } from "primevue/usetoast";
import { Button, InputText } from 'primevue';

const initialValues = ref({
    username: '',
    email: ''
});

const onFormSubmit = () => {
  const toast = useToast()
  toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
};
</script>
  
<template>
  <div class="mx-auto p-3">
    <img src="../../assets/logo.png" alt="Logo" class="block mx-auto object-cover h-20" loading="lazy" />
    
    <!-- Top -->
    <div class="text-center">
      <p className='mt-7 text-2xl font-semibold text-gray-800'>
        Login with email
      </p>
      <p className='text-md text-gray-500 text-center'>
        Please enter your email address to receive OTP
      </p>
    </div>
    
    <!-- Form -->
    <div class="card flex mt-3">
      <Form :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col max-[420px]:w-full lg:w-lg gap-4">
        <div class="flex flex-col gap-1">
          <p>Email Address</p>
          <InputText name="email" type="text" placeholder="user@gmail.com" fluid />
        </div>
        <div class="flex flex-col gap-1">
          <p>Password</p>
          <InputText name="password" type="password" placeholder="password" fluid />
        </div>
        <Button type="submit" severity="warn" label="Submit" />
      </Form>
    </div>

    <!-- Footer -->
    <p class='mt-4 text-sm text-gray-600 text-center'>
      Don't have an account? 
      <span class='text-orange-500 font-medium hover:underline'>Signup</span>
    </p>
  </div>
</template>

<style scoped></style>
