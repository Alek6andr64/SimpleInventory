<template>
  <div class="product-manager">
      <section class="panel">
        <div class="panel-header">
          <h1>Товары</h1>
          <form class="input-group" @submit.prevent="submit">
            <input
              v-model.trim="query"
              type="text"
              placeholder="Поиск..."
            />
            <button type="submit">
              <img :src="searchIcon" alt="Искать" width="18" height="18" class="icon" />
            </button>
          </form>
        </div>
    </section>

    <section class="panel">
      <form @submit.prevent="save" class="form">
        <input v-model="form.name" placeholder="Название" required />
        <input v-model.number="form.price" type="number" placeholder="Цена" required />
        <input v-model.number="form.quantity" type="number" placeholder="Количество" />
        <input v-model="form.category" placeholder="Категория" required />
        <button type="submit">{{ editingId ? 'Сохранить' : 'Добавить' }}</button>
        <button v-if="editingId" type="button" @click="resetForm">Отмена</button>
      </form>
    </section>

    <section class="panel" v-if="products.length">
      <table>
        <thead>
          <tr>
            <th>Название</th>
            <th>Цена за штуку</th>
            <th>Количество</th>
            <th>Категория</th>
            <th class="actions-col"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in products" :key="p._id">
            <td>{{ p.name }}</td>
            <td>{{ p.price }}</td>
            <td>{{ p.quantity }}</td>
            <td>{{ p.category }}</td>
            <td class="buttons-td">
              <button class="table-button" @click="edit(p)">
                <img :src="editIcon" alt="Редактировать" width="18" height="18" class="icon" />
              </button>
              <button class="table-button" @click="remove(p._id)">
                <img :src="deleteIcon" alt="Удалить" width="18" height="18" class="icon" />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { api } from './API.js';
import editIcon from '../assets/edit.svg';
import deleteIcon from '../assets/delete.svg';
import searchIcon from '../assets/search.svg';

const products = ref([]);
const error = ref('');
const editingId = ref(null);

const form = reactive({
  name: '',
  price: 0,
  quantity: 0,
  category: '',
});

async function load() {
  try {
    products.value = await api.getAll();
    error.value = '';
  } catch (e) {
    error.value = e.message;
  }
}

onMounted(load);

async function save() {
  try {
    if (editingId.value) {
      await api.update(editingId.value, { ...form });
      editingId.value = null;
    } else {
      await api.create({ ...form });
    }
    resetForm();
    await load();
  } catch (e) {
    error.value = e.message;
  }
}

function edit(product) {
  editingId.value = product._id;
  form.name = product.name;
  form.price = product.price;
  form.quantity = product.quantity;
  form.category = product.category;
}

function resetForm() {
  editingId.value = null;
  form.name = '';
  form.price = 0;
  form.quantity = 0;
  form.category = '';
}

async function remove(id) {
  if (!confirm('Удалить товар?')) return;
  try {
    await api.remove(id);
    await load();
  } catch (e) {
    error.value = e.message;
  }
}
</script>

<style scoped>

.panel-header {
  display: flex;
  align-items: center;  
  gap: 1rem;            
}

.panel-header h1 {
  margin: 0;              
}

.input-group {
  display: flex;
  align-items: center;
  gap: .5rem;
  flex: 1;                 
  min-width: 0;             
}

.input-group input {
  flex: 1;                 
  min-width: 0;           
  margin-left: 20rem;
  padding:.65rem .7rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: #fff;
}

.input-group button {   
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: .5rem .7rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
}

.input-group button:hover {
  background: #e5e7eb;
}

.product-manager {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
}

.panel {
  width: 120%;
  background: #f3f4f6;
  border-radius: 8px;
  padding: 1rem 1.25rem;
  box-sizing: border-box;
}

.form {
  display: flex;
  gap: .5rem;
  flex-wrap: wrap;
  align-items: center;
}

.form input {
  padding: .5rem;
  flex: 1 1 140px;    
  min-width: 0;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: #fff;
}

.form button {
  padding: .5rem .9rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
}

.form button[type="submit"] {
  background: #2563eb;
  border-color: #2563eb;
  color: #fff;
}

.error {
  color: #dc2626;
  margin: 0;
}

table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

th, td {
  padding: .5rem;
  border: 1px solid #ddd;
  text-align: left;
  vertical-align: middle;
  word-break: break-word; 
}

th {
  background: #e5e7eb;
}

.actions-col {
  width: 110px;
}

.buttons-td {
  text-align: center;
  white-space: nowrap;
}

.table-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: .35rem;
  margin: 0 .25rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
}

.table-button:hover {
  background: #e5e7eb;
}
</style>