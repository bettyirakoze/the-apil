<template>
  <div class="container">
    <div class="product-grid">
      <div v-for="item in products" :key="item.id" class="product-card">
        <img :src="item.image" alt="product image" />
        <h2>{{ item.title }}</h2>
        <p>{{ item.description }}</p>
        
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "./components/axios_config.js"; // make sure your path is correct

const products = ref([]);

onMounted(async () => {
  try {
    const response = await api.get("/products"); // your API endpoint
    products.value = response.data;
  } catch (error) {
    console.error("Failed to load products:", error);
  }
});
</script>

<style>
/* Container with gradient background */
.container {
  padding: 40px;
  background: linear-gradient(to right, #f8f9fa, #7a9fb9);
  min-height: 100vh;
}


.product-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}


.product-card {
  background: white;
  padding: 20px;
  border-radius: 15px;
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
}


.product-card:hover {
  transform: translateY(-8px);
}

.product-card img {
  width: 100%;
  height: 200px;
  object-fit: contain;
  border-radius: 10px;
}

/* Product title */
.product-card h2 {
  font-size: 18px;
  margin: 15px 0;
  color: #1565c0;
}

/* Product description */
.product-card p {
  font-size: 14px;
  color: #555;
  margin-bottom: 15px;
}

/* Button styling */
.product-card button {
  padding: 10px 20px;
  border: none;
  border-radius: 25px;
  background: #1976d2;
  color: white;
  cursor: pointer;
  transition: background 0.3s;
}

.product-card button:hover {
  background: #0d47a1;
}

/* Responsive: 1 column on small screens */
@media (max-width: 900px) {
  .product-grid {
    grid-template-columns: repeat(1, 1fr);
  }
}
</style>