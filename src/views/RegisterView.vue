<template>
  <div class="auth-container">
    <Card class="auth-card">
      <template #title>
        <div class="text-center mb-4">
          <h2>Create Account</h2>
          <p class="text-muted-color mt-2">Sign up to get started with our platform.</p>
        </div>
      </template>
      
      <template #content>
        <form @submit.prevent="handleSubmit">
          <Message v-if="error" severity="error" :closable="false" class="mb-4">
            {{ error }}
          </Message>

          <Message v-if="successMessage" severity="success" :closable="false" class="mb-4">
            {{ successMessage }}
          </Message>

          <div class="flex flex-col gap-4">
            <div>
              <label for="displayName" class="block mb-2 font-medium">Display Name</label>
              <InputText
                id="displayName"
                v-model="displayName"
                type="text"
                placeholder="Enter your name"
                :invalid="!!displayNameError"
                class="w-full"
              />
              <small v-if="displayNameError" class="p-error">{{ displayNameError }}</small>
            </div>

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
                toggleMask
                :invalid="!!passwordError"
                class="w-full"
                :pt="{ pcInput: { root: { class: 'w-full' } } }"
                required
              >
                <template #footer>
                  <Divider />
                  <p class="mt-2 mb-2 text-sm">Suggestions:</p>
                  <ul class="pl-2 ml-2 mt-0 text-sm" style="line-height: 1.5">
                    <li>At least 8 characters</li>
                    <li>At least one uppercase letter</li>
                    <li>At least one number</li>
                  </ul>
                </template>
              </Password>
              <small v-if="passwordError" class="p-error">{{ passwordError }}</small>
            </div>

            <div>
              <label for="confirmPassword" class="block mb-2 font-medium">Confirm Password</label>
              <Password
                id="confirmPassword"
                v-model="confirmPassword"
                placeholder="Confirm your password"
                :feedback="false"
                toggleMask
                :invalid="!!confirmPasswordError"
                class="w-full"
                :pt="{ pcInput: { root: { class: 'w-full' } } }"
                required
              />
              <small v-if="confirmPasswordError" class="p-error">{{ confirmPasswordError }}</small>
            </div>

            <div class="flex items-center gap-2">
              <Checkbox v-model="acceptTerms" inputId="terms" :binary="true" />
              <label for="terms">
                I agree to the Terms and Conditions
              </label>
            </div>
            <small v-if="termsError" class="p-error">{{ termsError }}</small>

            <Button
              type="submit"
              label="Sign Up"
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
            Already have an account?
            <router-link to="/login" class="text-primary font-medium">
              Sign In
            </router-link>
          </p>
        </div>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores';
import Button from 'primevue/button';
import Card from 'primevue/card';
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Checkbox from 'primevue/checkbox';
import Message from 'primevue/message';
import Divider from 'primevue/divider';

const router = useRouter();
const authStore = useAuthStore();

const displayName = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const acceptTerms = ref(false);
const loading = ref(false);
const error = ref('');
const successMessage = ref('');

const displayNameError = ref('');
const emailError = ref('');
const passwordError = ref('');
const confirmPasswordError = ref('');
const termsError = ref('');

const validateForm = () => {
  let isValid = true;
  displayNameError.value = '';
  emailError.value = '';
  passwordError.value = '';
  confirmPasswordError.value = '';
  termsError.value = '';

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
  } else if (password.value.length < 8) {
    passwordError.value = 'Password must be at least 8 characters';
    isValid = false;
  } else if (!/(?=.*[A-Z])/.test(password.value)) {
    passwordError.value = 'Password must contain at least one uppercase letter';
    isValid = false;
  } else if (!/(?=.*[0-9])/.test(password.value)) {
    passwordError.value = 'Password must contain at least one number';
    isValid = false;
  }

  if (!confirmPassword.value) {
    confirmPasswordError.value = 'Please confirm your password';
    isValid = false;
  } else if (password.value !== confirmPassword.value) {
    confirmPasswordError.value = 'Passwords do not match';
    isValid = false;
  }

  if (!acceptTerms.value) {
    termsError.value = 'You must accept the terms and conditions';
    isValid = false;
  }

  return isValid;
};

const handleSubmit = async () => {
  if (!validateForm()) return;

  try {
    loading.value = true;
    error.value = '';
    successMessage.value = '';
    
    await authStore.register(email.value, password.value, displayName.value || undefined);
    
    successMessage.value = 'Account created successfully! Verification email sent.';
    
    // Redirect to home after a short delay
    setTimeout(() => {
      router.push('/');
    }, 2000);
  } catch (err: any) {
    console.error('Registration error:', err);
    error.value = err.message || 'Failed to create account. Please try again.';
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

