<template>
  <div class="layout">
    <aside class="sidebar">
      <div class="brand">☁︎ CloudDream</div>
      <nav>
        <RouterLink to="/dashboard">Dashboard</RouterLink>
        <RouterLink to="/documents">Documents</RouterLink>
      </nav>
    </aside>

    <main class="main">
      <header class="topbar">
        <h1>Dashboard</h1>
        <div class="user">Demo User</div>
      </header>

      <section class="content">
        <div class="stat-grid">
          <div class="stat">
            <div class="stat-label">Documents</div>
            <div class="stat-value">{{ docCount }}</div>
            <div class="stat-meta">Total in store</div>
          </div>
          <div class="stat">
            <div class="stat-label">Service status</div>
            <div class="stat-value" :class="{ ok: healthOk }">
              {{ healthStatus }}
            </div>
            <div class="stat-meta">{{ healthVersion }}</div>
          </div>
          <div class="stat">
            <div class="stat-label">Uptime</div>
            <div class="stat-value">{{ uptimeText }}</div>
            <div class="stat-meta">Since last restart</div>
          </div>
        </div>

        <div class="welcome-card">
          <h2>Welcome to CloudDream Engine</h2>
          <p>
            This MVP scaffold ships with health checks, demo authentication and
            document CRUD. Higher-level capabilities — multi-source ingestion,
            content parsing pipeline, knowledge graph and retrieval-augmented
            generation — are tracked on the
            <a href="https://github.com/TANGandXUE/hackathon-attrax-s1/blob/main/ROADMAP.md" target="_blank">roadmap</a>.
          </p>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { RouterLink } from 'vue-router';
import { apiClient } from '../api/client';

const docCount = ref(0);
const healthStatus = ref('—');
const healthVersion = ref('');
const uptimeSec = ref(0);

const healthOk = computed(() => healthStatus.value === 'ok');
const uptimeText = computed(() => {
  const s = Math.floor(uptimeSec.value);
  if (s < 60) return `${s}s`;
  if (s < 3600) return `${Math.floor(s / 60)}m`;
  return `${Math.floor(s / 3600)}h`;
});

onMounted(async () => {
  try {
    const health: any = await apiClient.get('/health');
    healthStatus.value = health.status;
    healthVersion.value = `v${health.version}`;
    uptimeSec.value = health.uptime ?? 0;
  } catch {
    healthStatus.value = 'unreachable';
  }
  try {
    const docs: any = await apiClient.get('/documents');
    docCount.value = Array.isArray(docs) ? docs.length : 0;
  } catch {
    /* ignore */
  }
});
</script>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  min-height: 100vh;
}
.sidebar {
  background: #0f172a;
  color: #cbd5e1;
  padding: 24px 16px;
}
.brand {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  padding: 8px 12px;
  margin-bottom: 24px;
}
.sidebar nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sidebar nav a {
  padding: 10px 12px;
  border-radius: 6px;
  color: #cbd5e1;
  font-size: 14px;
  transition: background 0.15s;
}
.sidebar nav a:hover {
  background: #1e293b;
}
.sidebar nav a.router-link-active {
  background: #1a73e8;
  color: #fff;
}
.main {
  display: flex;
  flex-direction: column;
}
.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 32px;
  background: #fff;
  border-bottom: 1px solid #e2e8f0;
}
.topbar h1 {
  font-size: 18px;
  font-weight: 600;
}
.user {
  font-size: 13px;
  color: #64748b;
}
.content {
  padding: 32px;
}
.stat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}
.stat {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}
.stat-label {
  font-size: 12px;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.stat-value {
  font-size: 28px;
  font-weight: 600;
  margin: 8px 0;
  color: #0f172a;
}
.stat-value.ok {
  color: #059669;
}
.stat-meta {
  font-size: 12px;
  color: #94a3b8;
}
.welcome-card {
  background: #fff;
  padding: 28px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}
.welcome-card h2 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 12px;
}
.welcome-card p {
  color: #475569;
  font-size: 14px;
  line-height: 1.6;
}
.welcome-card a {
  color: #1a73e8;
}
</style>
