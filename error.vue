<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800">
    <p class="text-6xl font-bold">{{ error?.statusCode }}</p>
    <p class="text-2xl my-4">Oops.. something went wrong</p>
    <p class="mb-6 text-gray-600">{{ error?.message }}</p>
    <button
      @click="handleClearError"
      class="px-6 py-2 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition"
    >
      Go Home
    </button>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const handleClearError = () => {
  clearError({ redirect: '/' })
}
</script>
