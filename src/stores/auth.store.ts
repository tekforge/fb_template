import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth';
import { auth, authService, firestoreService } from '@/services';
import type { User, UserProfile } from '@/types';

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<User | null>(null);
  const userProfile = ref<UserProfile | null>(null);
  const loading = ref(true);
  const error = ref<string | null>(null);
  const initialized = ref(false);

  // Getters
  const isAuthenticated = computed(() => !!user.value);
  const userEmail = computed(() => user.value?.email || null);
  const userId = computed(() => user.value?.uid || null);

  // Actions
  const setUser = (firebaseUser: FirebaseUser | null) => {
    if (firebaseUser) {
      user.value = {
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName,
        photoURL: firebaseUser.photoURL,
        emailVerified: firebaseUser.emailVerified,
      };
    } else {
      user.value = null;
      userProfile.value = null;
    }
  };

  const loadUserProfile = async (uid: string) => {
    try {
      const profile = await firestoreService.getDocument<UserProfile>('users', uid);
      userProfile.value = profile;
    } catch (err: any) {
      console.error('Error loading user profile:', err);
      error.value = err.message;
    }
  };

  const register = async (email: string, password: string, displayName?: string) => {
    try {
      loading.value = true;
      error.value = null;
      
      const firebaseUser = await authService.register(email, password, displayName);
      
      // Create user profile in Firestore
      await firestoreService.setDocument('users', firebaseUser.uid, {
        email: firebaseUser.email,
        displayName: displayName || null,
        photoURL: null,
      });
      
      setUser(firebaseUser);
      await loadUserProfile(firebaseUser.uid);
      
      return firebaseUser;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const login = async (email: string, password: string) => {
    try {
      loading.value = true;
      error.value = null;
      
      const firebaseUser = await authService.login(email, password);
      setUser(firebaseUser);
      await loadUserProfile(firebaseUser.uid);
      
      return firebaseUser;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    try {
      loading.value = true;
      error.value = null;
      
      await authService.logout();
      setUser(null);
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateProfile = async (updates: { displayName?: string; photoURL?: string }) => {
    try {
      loading.value = true;
      error.value = null;
      
      await authService.updateUserProfile(updates);
      
      if (user.value) {
        user.value = {
          ...user.value,
          ...updates,
        };
        
        // Update Firestore profile
        await firestoreService.updateDocument('users', user.value.uid, updates);
        await loadUserProfile(user.value.uid);
      }
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      loading.value = true;
      error.value = null;
      
      await authService.resetPassword(email);
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const sendVerificationEmail = async () => {
    try {
      loading.value = true;
      error.value = null;
      
      await authService.sendVerificationEmail();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const initAuth = () => {
    return new Promise<void>((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        setUser(firebaseUser);
        
        if (firebaseUser) {
          await loadUserProfile(firebaseUser.uid);
        }
        
        loading.value = false;
        
        if (!initialized.value) {
          initialized.value = true;
          resolve();
        }
        
        // Clean up listener after first auth state change
        if (initialized.value) {
          unsubscribe();
        }
      });
    });
  };

  const clearError = () => {
    error.value = null;
  };

  return {
    // State
    user,
    userProfile,
    loading,
    error,
    initialized,
    // Getters
    isAuthenticated,
    userEmail,
    userId,
    // Actions
    register,
    login,
    logout,
    updateProfile,
    resetPassword,
    sendVerificationEmail,
    initAuth,
    clearError,
  };
});

