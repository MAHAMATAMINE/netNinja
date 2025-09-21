<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-6">
    <div class="bg-white shadow-xl rounded-xl w-full max-w-6xl p-8">
      <div v-if="!product" class="text-center text-gray-500">Loading product...</div>
      <div v-else class="flex flex-col md:flex-row gap-8">
        
        <!-- Product Image -->
        <div class="md:w-1/2 flex items-center justify-center">
          <img :src="product.image" alt="product image" class="max-h-96 object-contain rounded-lg" />
        </div>

        <!-- Product Details -->
        <div class="md:w-1/2 flex flex-col justify-between">
          <div>
            <h1 class="text-3xl font-bold mb-4 text-gray-800">{{ product.title }}</h1>
            <p class="text-2xl font-semibold text-green-600 mb-4">${{ product.price }}</p>
            <p class="text-gray-700 mb-6">{{ product.description }}</p>
          </div>
          <button class="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition duration-300 w-max">
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
// Minimal fetch
const { id } = useRoute().params
const { data: product } = await useFetch(`https://fakestoreapi.com/products/${id}`)
</script>
