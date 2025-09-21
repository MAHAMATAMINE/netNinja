<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-10 p-6">
    <div class="p-7 flex justify-center items-center">
      <img :src="product.image" alt="img" class="w-full max-h-96 object-contain" />
    </div>
    <div class="flex flex-col">
      <h2 class="text-2xl font-bold mb-4">{{ product.title }}</h2>
      <p class="text-lg font-semibold text-green-500 mb-2">${{ product.price }}</p>
      <p class="text-gray-600 leading-relaxed">{{ product.description }}</p>
      <button
        class="mt-6 flex items-center bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
      >
        <i class="material-icons mr-2">add_shopping_cart</i>
        <span>Add to cart</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const { product } = defineProps<{
  product: { id: number; title: string; price: number; description: string; image: string }
}>()
</script>
