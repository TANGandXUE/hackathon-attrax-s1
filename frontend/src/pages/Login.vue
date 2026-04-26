<template>
  <div class="login-page">
    <div class="card">
      <div class="brand">
        <div class="logo">☁︎</div>
        <h1>CloudDream Engine</h1>
        <p class="subtitle">Self-hosted AI knowledge platform</p>
      </div>

      <form @submit.prevent="onSubmit">
        <label>
          <span>Email</span>
          <input
            v-model="email"
            type="email"
            placeholder="demo@clouddream.engine"
            required
            autocomplete="email"
          />
        </label>

        <label>
          <span>Password</span>
          <input
            v-model="password"
            type="password"
            placeholder="••••••••"
            required
            autocomplete="current-password"
          />
        </label>

        <button type="submit" :disabled="loading">
          {{ loading ? 'Signing in…' : 'Sign in' }}
        </button>

        <p v-if="error" class="error">{{ error }}</p>
      </form>

      <p class="hint">
        Demo: <code>demo@clouddream.engine</code> / <code>demo1234</code>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const email = ref('demo@clouddream.engine');
const password = ref('demo1234');
const loading = ref(false);
const error = ref('');
const router = useRouter();
const authStore = useAuthStore();

async function onSubmit() {
  loading.value = true;
  error.value = '';
  try {
    await authStore.login(email.value, password.value);
    router.push('/dashboard');
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Login failed';
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4ecf7 100%);
  padding: 24px;
}
.card {
  width: 100%;
  max-width: 400px;
  padding: 40px 36px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.08);
}
.brand {
  text-align: center;
  margin-bottom: 32px;
}
.logo {
  width: 56px;
  height: 56px;
  margin: 0 auto 12px;
  border-radius: 14px;
  background: linear-gradient(135deg, #1a73e8, #6c8eff);
  color: #fff;
  font-size: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
}
h1 {
  font-size: 22px;
  font-weight: 600;
  color: #0f172a;
}
.subtitle {
  color: #64748b;
  margin-top: 6px;
  font-size: 13px;
}
label {
  display: block;
  margin-bottom: 16px;
}
label span {
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #475569;
  margin-bottom: 6px;
}
input {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.15s;
}
input:focus {
  outline: none;
  border-color: #1a73e8;
}
button {
  width: 100%;
  padding: 12px;
  margin-top: 8px;
  background: #1a73e8;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  transition: background 0.15s;
}
button:hover:not(:disabled) {
  background: #1557b0;
}
button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.error {
  color: #dc2626;
  margin-top: 12px;
  font-size: 13px;
  text-align: center;
}
.hint {
  margin-top: 20px;
  text-align: center;
  font-size: 12px;
  color: #94a3b8;
}
.hint code {
  background: #f1f5f9;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: ui-monospace, SFMono-Regular, monospace;
}
</style>
