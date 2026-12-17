<template>
  <div class="app">
    <header>
      <h1>SimpleInventory</h1>
    </header>

    <main>
      <!-- Форма добавления и редактирования -->
      <form @submit.prevent="save" class="form">
        <input v-model="form.name" placeholder="Название" required />
        <input v-model.number="form.price" type="number" placeholder="Цена" required />
        <input v-model.number="form.quantity" type="number" placeholder="Кол-во" />
        <input v-model="form.category" placeholder="Категория" required />
        <button type="submit">{{ editingId ? 'Сохранить' : 'Добавить' }}</button>
        <button v-if="editingId" type="button" @click="resetForm">Отмена</button>
      </form>

      <p v-if="error" class="error">{{ error }}</p>

      <!-- Список товаров -->
      <table v-if="products.length">
        <thead>
          <tr>
            <th>Название</th><th>Цена</th><th>Кол-во</th><th>Категория</th><th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in products" :key="p._id">
            <td>{{ p.name }}</td>
            <td>{{ p.price }}</td>
            <td>{{ p.quantity }}</td>
            <td>{{ p.category }}</td>
            <td>
              <button @click="edit(p)">✏️</button>
              <button @click="remove(p._id)">🗑️</button>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-else>Товаров пока нет</p>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { api } from './API.js';

const products = ref([]);
const error = ref('');
const editingId = ref(null);

const form = reactive({
  name: '',
  price: 0,
  quantity: 0,
  category: '',
});

// Загрузить список при старте
async function load() {
  try {
    products.value = await api.getAll();
    error.value = '';
  } catch (e) {
    error.value = e.message;
  }
}

onMounted(load);

// Создать или обновить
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

// Заполнить форму для редактирования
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

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: Arial, sans-serif; }
.app { max-width: 800px; margin: 2rem auto; padding: 1rem; }
header { margin-bottom: 1.5rem; }
.form { display: flex; gap: .5rem; flex-wrap: wrap; margin-bottom: 1rem; }
.form input { padding: .5rem; }
.error { color: red; margin: .5rem 0; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: .5rem; border: 1px solid #ddd; text-align: left; }
button { padding: .4rem .8rem; cursor: pointer; }
</style>