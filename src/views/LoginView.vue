<template>
  <div class="auth-container">
    <Card class="auth-card">
      <template #title>
        <div class="text-center mb-4">
          <h2>Sign In</h2>
          <p class="text-muted-color mt-2">Welcome back! Please sign in to continue.</p>
        </div>
      </template>
      
      <template #content>
        <form @submit.prevent="handleSubmit">
          <Message v-if="error" severity="error" :closable="false" class="mb-4">
            {{ error }}
          </Message>

          <div class="flex flex-col gap-4">
            <div>
              <label for="email" class="block mb-2 font-medium">Email</label>
              <InputText
                id="email"
                v-model="email"
                type="email"
                placeholder="Enter your email"
                :invalid="!!emailError"
                class="w-full"
                required
              />
              <small v-if="emailError" class="p-error">{{ emailError }}</small>
            </div>

            <div>
              <label for="password" class="block mb-2 font-medium">Password</label>
              <Password
                id="password"
                v-model="password"
                placeholder="Enter your password"
                :feedback="false"
                toggleMask
                :invalid="!!passwordError"
                class="w-full"
                :pt="{ pcInput: { root: { class: 'w-full' } } }"
                required
              />
              <small v-if="passwordError" class="p-error">{{ passwordError }}</small>
            </div>

            <div class="flex justify-between items-center">
              <div class="flex items-center gap-2">
                <Checkbox v-model="rememberMe" inputId="remember" :binary="true" />
                <label for="remember">Remember me</label>
              </div>
              <router-link to="/forgot-password" class="text-primary">
                Forgot password?
              </router-link>
            </div>

            <Button
              type="submit"
              label="Sign In"
              :loading="loading"
              class="w-full"
              :disabled="loading"
            />
          </div>
        </form>
      </template>

      <template #footer>
        <div class="text-center">
          <p>
            Don't have an account?
            <router-link to="/register" class="text-primary font-medium">
              Sign Up
            </router-link>
          </p>
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '@/stores';
import Button from 'primevue/button';
import Card from 'primevue/card';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Checkbox from 'primevue/checkbox';
import Message from 'primevue/message';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const email = ref('');
const password = ref('');
const rememberMe = ref(false);
const loading = ref(false);
const error = ref('');
const emailError = ref('');
const passwordError = ref('');

const validateForm = () => {
  let isValid = true;
  emailError.value = '';
  passwordError.value = '';

  if (!email.value) {
    emailError.value = 'Email is required';
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    emailError.value = 'Please enter a valid email';
    isValid = false;
  }

  if (!password.value) {
    passwordError.value = 'Password is required';
    isValid = false;
  }

  return isValid;
};

const handleSubmit = async () => {
  if (!validateForm()) return;

  try {
    loading.value = true;
    error.value = '';
    
    await authStore.login(email.value, password.value);
    
    // Redirect to intended page or home
    const redirect = route.query.redirect as string || '/';
    router.push(redirect);
  } catch (err: any) {
    console.error('Login error:', err);
    error.value = err.message || 'Failed to sign in. Please check your credentials.';
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
:deep(.p-password) {
  width: 100%;
}

:deep(.p-password-input) {
  width: 100%;
}
</style>

