<template>
  <div class="app-layout">
    <header class="app-header">
      <div class="container">
        <div class="flex justify-between items-center">
          <div class="logo">
            <router-link to="/">
              <h2>Firebase Template</h2>
            </router-link>
          </div>

          <nav class="flex items-center gap-4">
            <router-link to="/" class="nav-link">
              <Icon :path="mdiHome" :size="20" />
              <span>Home</span>
            </router-link>

            <router-link to="/profile" class="nav-link">
              <Icon :path="mdiAccount" :size="20" />
              <span>Profile</span>
            </router-link>

            <Button
              label="Logout"
              severity="secondary"
              size="small"
              @click="handleLogout"
            >
              <template #icon>
                <Icon :path="mdiLogout" :size="18" class="mr-2" />
              </template>
            </Button>
          </nav>
        </div>
      </div>
    </header>

    <main class="app-main">
      <slot />
    </main>

    <footer class="app-footer">
      <div class="container">
        <p class="text-center text-muted-color">
          &copy; {{ new Date().getFullYear() }} Firebase Template. All rights reserved.
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores';
import { useToast } from 'primevue/usetoast';
import Button from 'primevue/button';
import Icon from '@/components/Icon.vue';
import { mdiHome, mdiAccount, mdiLogout } from '@mdi/js';

const router = useRouter();
const authStore = useAuthStore();
const toast = useToast();

const handleLogout = async () => {
  try {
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
  }
};
</script>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-header {
  background: var(--p-surface-0);
  border-bottom: 1px solid var(--p-surface-border);
  padding: 1rem 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.logo h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--p-primary-color);
  margin: 0;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: var(--p-border-radius);
  color: var(--p-text-color);
  text-decoration: none;
  transition: all 0.2s;
}

.nav-link:hover {
  background: var(--p-surface-100);
  color: var(--p-primary-color);
}

.nav-link.router-link-active {
  color: var(--p-primary-color);
  font-weight: 600;
}

.app-main {
  flex: 1;
  background: var(--p-surface-50);
}

.app-footer {
  background: var(--p-surface-0);
  border-top: 1px solid var(--p-surface-border);
  padding: 1.5rem 0;
  margin-top: 2rem;
}
</style>

