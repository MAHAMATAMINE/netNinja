<template>
  <div class="text-center">
    <img :src="product.image" alt="img" class="mx-auto h-40 object-contain" />
    <p class="font-bold text-gray-500 m-4 truncate">{{ product.title }}</p>
    <NuxtLink :to="`/products/${product.id}`" class="text-blue-400 hover:underline">
      <p class="my-4">View details</p>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
const { product } = defineProps<{ product: any }>()
</script>
