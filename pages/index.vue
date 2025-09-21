<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Page Title -->
    <div class="text-center py-10">
      <h1 class="text-4xl font-bold text-gray-800">🏪 Sales Dashboard</h1>
      <p class="text-gray-500 mt-2">Track your sales and performance</p>
    </div>

    <div class="max-w-5xl mx-auto px-4">
      <!-- Chart Section -->
      <div class="bg-white shadow-md rounded-2xl p-6 mb-10">
        <h2 class="text-xl font-semibold text-gray-700 mb-4">📊 Sales Overview</h2>
        <apexchart
          type="line"
          height="350"
          :series="lineChartSeries"
          :options="lineChartOptions"
        />
      </div>

      <!-- Top Products (from fakestoreapi) -->
      <div class="bg-white shadow-md rounded-2xl p-6 mb-10">
        <h2 class="text-xl font-semibold text-gray-700 mb-6">🔥 Top Products</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="product in products"
            :key="product.id"
            class="bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition"
          >
            <img
              :src="product.image"
              alt="product"
              class="h-32 w-full object-contain rounded-md mb-3"
            />
            <p class="font-semibold text-gray-800">{{ product.title }}</p>
            <p class="text-gray-500 text-sm">${{ product.price }}</p>
          </div>
        </div>
      </div>

      <!-- Recent Orders -->
      <div class="bg-white shadow-md rounded-2xl p-6">
        <h2 class="text-xl font-semibold text-gray-700 mb-4">🧾 Recent Orders</h2>
        <ul>
          <li
            v-for="order in orders"
            :key="order.id"
            class="flex justify-between py-2 border-b last:border-0"
          >
            <span>{{ order.customer }}</span>
            <span class="text-gray-500">${{ order.total }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";

const lineChartSeries = ref([
  { name: "Sales", data: [30, 40, 35, 50, 49, 60, 70] },
]);

const lineChartOptions = ref({
  chart: { toolbar: { show: false }, zoom: { enabled: false } },
  stroke: { curve: "smooth", width: 3 },
  markers: { size: 5 },
  colors: ["#4f46e5"],
  xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"] },
  yaxis: { labels: { formatter: (val: number) => `$${val}` } },
});

const products = ref<any[]>([]);

onMounted(async () => {
  const res = await fetch("https://fakestoreapi.com/products?limit=3");
  products.value = await res.json();
});

const orders = ref([
  { id: 1, customer: "Alice", total: 120 },
  { id: 2, customer: "Bob", total: 75 },
  { id: 3, customer: "Charlie", total: 200 },
]);
</script>
