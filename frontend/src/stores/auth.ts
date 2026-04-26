import { defineStore } from 'pinia';
import { ref } from 'vue';
import { apiClient } from '../api/client';

interface AuthUser {
  email: string;
  name: string;
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(null);
  const user = ref<AuthUser | null>(null);

  async function login(email: string, password: string) {
    const res: any = await apiClient.post('/auth/login', { email, password });
    token.value = res.access_token;
    user.value = res.user;
    return res;
  }

  function logout() {
    token.value = null;
    user.value = null;
  }

  return { token, user, login, logout };
});
