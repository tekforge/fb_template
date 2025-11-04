<template>
  <div class="profile-view">
    <div class="container">
      <div class="flex justify-between items-center mb-4">
        <h1>Profile Settings</h1>
        <Button
          label="Back to Home"
          severity="secondary"
          @click="router.push('/')"
        >
          <template #icon>
            <Icon :path="mdiArrowLeft" :size="20" class="mr-2" />
          </template>
        </Button>
      </div>

      <div class="grid" style="display: grid; grid-template-columns: 1fr; gap: 1rem;">
        <!-- Profile Information -->
        <Card>
          <template #title>Profile Information</template>
          <template #content>
            <form @submit.prevent="handleUpdateProfile">
              <div class="flex flex-col gap-4">
                <div>
                  <label for="displayName" class="block mb-2 font-medium">Display Name</label>
                  <InputText
                    id="displayName"
                    v-model="displayName"
                    placeholder="Enter your display name"
                    class="w-full"
                  />
                </div>

                <div>
                  <label for="email" class="block mb-2 font-medium">Email</label>
                  <InputText
                    id="email"
                    :value="authStore.user?.email"
                    class="w-full"
                    disabled
                  />
                  <small class="text-muted-color">Email cannot be changed</small>
                </div>

                <Button
                  type="submit"
                  label="Update Profile"
                  :loading="profileLoading"
                  :disabled="profileLoading"
                />
              </div>
            </form>
          </template>
        </Card>

        <!-- Change Password -->
        <Card>
          <template #title>Change Password</template>
          <template #content>
            <form @submit.prevent="handleResetPassword">
              <div class="flex flex-col gap-4">
                <p class="text-muted-color">
                  Click the button below to receive a password reset email.
                </p>

                <Button
                  type="submit"
                  label="Send Password Reset Email"
                  severity="secondary"
                  :loading="passwordLoading"
                  :disabled="passwordLoading"
                >
                  <template #icon>
                    <Icon :path="mdiEmail" :size="20" class="mr-2" />
                  </template>
                </Button>
              </div>
            </form>
          </template>
        </Card>

        <!-- Account Actions -->
        <Card>
          <template #title>Account Actions</template>
          <template #content>
            <div class="flex flex-col gap-3">
              <div v-if="!authStore.user?.emailVerified">
                <p class="mb-2 text-warn-600">Your email is not verified.</p>
                <Button
                  label="Resend Verification Email"
                  severity="warn"
                  @click="handleResendVerification"
                  :loading="verificationLoading"
                >
                  <template #icon>
                    <Icon :path="mdiEmailCheck" :size="20" class="mr-2" />
                  </template>
                </Button>
              </div>
              <div v-else>
                <p class="mb-2 text-success-600 flex items-center gap-2">
                  <Icon :path="mdiCheckCircle" :size="20" />
                  Your email is verified
                </p>
              </div>
            </div>
          </template>
        </Card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores';
import { useToast } from 'primevue/usetoast';
import Button from 'primevue/button';
import Card from 'primevue/card';
import InputText from 'primevue/inputtext';
import Icon from '@/components/Icon.vue';
import {
  mdiArrowLeft,
  mdiEmail,
  mdiEmailCheck,
  mdiCheckCircle,
} from '@mdi/js';

const router = useRouter();
const authStore = useAuthStore();
const toast = useToast();

const displayName = ref('');
const profileLoading = ref(false);
const passwordLoading = ref(false);
const verificationLoading = ref(false);

onMounted(() => {
  displayName.value = authStore.user?.displayName || '';
});

const handleUpdateProfile = async () => {
  try {
    profileLoading.value = true;
    
    await authStore.updateProfile({
      displayName: displayName.value,
    });
    
    toast.add({
      severity: 'success',
      summary: 'Profile Updated',
      detail: 'Your profile has been updated successfully',
      life: 3000,
    });
  } catch (err: any) {
    console.error('Profile update error:', err);
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: err.message || 'Failed to update profile',
      life: 3000,
    });
  } finally {
    profileLoading.value = false;
  }
};

const handleResetPassword = async () => {
  if (!authStore.user?.email) return;
  
  try {
    passwordLoading.value = true;
    
    await authStore.resetPassword(authStore.user.email);
    
    toast.add({
      severity: 'success',
      summary: 'Email Sent',
      detail: 'Password reset email has been sent',
      life: 3000,
    });
  } catch (err: any) {
    console.error('Password reset error:', err);
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: err.message || 'Failed to send password reset email',
      life: 3000,
    });
  } finally {
    passwordLoading.value = false;
  }
};

const handleResendVerification = async () => {
  try {
    verificationLoading.value = true;
    
    await authStore.sendVerificationEmail();
    
    toast.add({
      severity: 'success',
      summary: 'Email Sent',
      detail: 'Verification email has been sent',
      life: 3000,
    });
  } catch (err: any) {
    console.error('Verification error:', err);
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: err.message || 'Failed to send verification email',
      life: 3000,
    });
  } finally {
    verificationLoading.value = false;
  }
};
</script>

<style scoped>
.profile-view {
  padding: 2rem 0;
}

h1 {
  font-size: 2rem;
  font-weight: 600;
  color: var(--p-text-color);
}
</style>

