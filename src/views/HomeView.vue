<template>
  <div class="home-view">
    <div class="container">
      <div class="flex justify-between items-center mb-4">
        <h1>Welcome {{ displayName }}!</h1>
        <Button
          label="Logout"
          icon-pos="right"
          @click="handleLogout"
          :loading="loading"
        >
          <template #icon>
            <Icon :path="mdiLogout" :size="20" class="ml-2" />
          </template>
        </Button>
      </div>

      <Card>
        <template #title>Dashboard</template>
        <template #content>
          <div class="flex flex-col gap-4">
            <div>
              <p><strong>Email:</strong> {{ authStore.user?.email }}</p>
              <p><strong>User ID:</strong> {{ authStore.user?.uid }}</p>
              <p>
                <strong>Email Verified:</strong>
                <Tag
                  :value="authStore.user?.emailVerified ? 'Yes' : 'No'"
                  :severity="authStore.user?.emailVerified ? 'success' : 'warn'"
                />
              </p>
            </div>

            <Divider />

            <div>
              <h3 class="mb-3">Quick Actions</h3>
              <div class="flex gap-2 flex-wrap">
                <Button
                  label="View Profile"
                  severity="secondary"
                  @click="router.push('/profile')"
                >
                  <template #icon>
                    <Icon :path="mdiAccount" :size="20" class="mr-2" />
                  </template>
                </Button>
                
                <Button
                  v-if="!authStore.user?.emailVerified"
                  label="Resend Verification Email"
                  severity="info"
                  @click="handleResendVerification"
                  :loading="verificationLoading"
                >
                  <template #icon>
                    <Icon :path="mdiEmail" :size="20" class="mr-2" />
                  </template>
                </Button>
              </div>
            </div>
          </div>
        </template>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores';
import { useToast } from 'primevue/usetoast';
import Button from 'primevue/button';
import Card from 'primevue/card';
import Tag from 'primevue/tag';
import Divider from 'primevue/divider';
import Icon from '@/components/Icon.vue';
import { mdiLogout, mdiAccount, mdiEmail } from '@mdi/js';

const router = useRouter();
const authStore = useAuthStore();
const toast = useToast();

const loading = ref(false);
const verificationLoading = ref(false);

const displayName = computed(() => {
  return authStore.user?.displayName || authStore.user?.email?.split('@')[0] || 'User';
});

const handleLogout = async () => {
  try {
    loading.value = true;
    await authStore.logout();
    toast.add({
      severity: 'success',
      summary: 'Logged Out',
      detail: 'You have been successfully logged out',
      life: 3000,
    });
    router.push('/login');
  } catch (err: any) {
    console.error('Logout error:', err);
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Failed to logout',
      life: 3000,
    });
  } finally {
    loading.value = false;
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
      detail: 'Failed to send verification email',
      life: 3000,
    });
  } finally {
    verificationLoading.value = false;
  }
};
</script>

<style scoped>
.home-view {
  padding: 2rem 0;
}

h1 {
  font-size: 2rem;
  font-weight: 600;
  color: var(--p-text-color);
}

h3 {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--p-text-color);
}
</style>

