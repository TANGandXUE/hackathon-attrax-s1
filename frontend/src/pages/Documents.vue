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
        <h1>Documents</h1>
        <button class="primary" @click="showForm = !showForm">
          {{ showForm ? 'Cancel' : '+ New document' }}
        </button>
      </header>

      <section class="content">
        <form v-if="showForm" class="new-form" @submit.prevent="onCreate">
          <input
            v-model="newDoc.title"
            placeholder="Document title"
            required
            maxlength="200"
          />
          <textarea
            v-model="newDoc.content"
            placeholder="Document content (optional)"
            rows="5"
          />
          <div class="form-actions">
            <button type="submit" class="primary">Save</button>
          </div>
        </form>

        <ul class="doc-list" v-if="docs.length">
          <li v-for="doc in docs" :key="doc.id" class="doc-item">
            <div class="doc-main">
              <div class="doc-title">{{ doc.title }}</div>
              <div class="doc-meta">
                #{{ doc.id }} · {{ formatDate(doc.createdAt) }}
              </div>
              <div class="doc-content" v-if="doc.content">{{ doc.content }}</div>
            </div>
            <button class="danger" @click="onDelete(doc.id)">Delete</button>
          </li>
        </ul>

        <div v-else class="empty">
          <div class="empty-icon">📄</div>
          <p>No documents yet</p>
          <span>Click "New document" to create your first one</span>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { apiClient } from '../api/client';

interface Doc {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

const docs = ref<Doc[]>([]);
const showForm = ref(false);
const newDoc = ref({ title: '', content: '' });

async function load() {
  try {
    const r: any = await apiClient.get('/documents');
    docs.value = r;
  } catch {
    docs.value = [];
  }
}

async function onCreate() {
  if (!newDoc.value.title.trim()) return;
  await apiClient.post('/documents', newDoc.value);
  newDoc.value = { title: '', content: '' };
  showForm.value = false;
  await load();
}

async function onDelete(id: string) {
  if (!confirm(`Delete document #${id}?`)) return;
  await apiClient.delete(`/documents/${id}`);
  await load();
}

function formatDate(s: string) {
  return new Date(s).toLocaleString();
}

onMounted(load);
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
}
.sidebar nav a:hover {
  background: #1e293b;
}
.sidebar nav a.router-link-active {
  background: #1a73e8;
  color: #fff;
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
.content {
  padding: 32px;
}
button {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
}
button.primary {
  background: #1a73e8;
  color: #fff;
}
button.primary:hover {
  background: #1557b0;
}
button.danger {
  background: #fee2e2;
  color: #dc2626;
}
button.danger:hover {
  background: #fecaca;
}
.new-form {
  background: #fff;
  padding: 20px;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  margin-bottom: 20px;
}
.new-form input,
.new-form textarea {
  width: 100%;
  padding: 10px 12px;
  margin-bottom: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
}
.new-form input:focus,
.new-form textarea:focus {
  outline: none;
  border-color: #1a73e8;
}
.form-actions {
  display: flex;
  justify-content: flex-end;
}
.doc-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.doc-item {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  background: #fff;
  padding: 16px 20px;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
}
.doc-main {
  flex: 1;
  min-width: 0;
}
.doc-title {
  font-weight: 500;
  font-size: 15px;
  color: #0f172a;
}
.doc-meta {
  font-size: 12px;
  color: #94a3b8;
  margin-top: 4px;
}
.doc-content {
  margin-top: 8px;
  color: #475569;
  font-size: 13px;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.empty {
  text-align: center;
  padding: 80px 20px;
  color: #94a3b8;
}
.empty-icon {
  font-size: 48px;
  margin-bottom: 12px;
}
.empty p {
  font-size: 16px;
  color: #64748b;
  margin-bottom: 4px;
}
.empty span {
  font-size: 13px;
}
</style>
