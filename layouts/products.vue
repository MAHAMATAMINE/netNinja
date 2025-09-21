<template>
  <div>
     <header class="shadow-sm bg-white">
      <nav class="container mx-auto p-4 flex justify-between">
        <NuxtLink to="/products" class="font-bold">Dojo Mojo Merch</NuxtLink>
        <ul class="flex gap-4">
          <li><NuxtLink to="/">Home</NuxtLink></li>
       
          <li><NuxtLink to="/products">Products</NuxtLink></li>
        </ul>
      </nav>
    </header>
  <div class="container mx-auto p-4">
    <slot/>
  </div>
 
  </div>
</template>

<script setup>

</script>

<style  scoped>
.router-link-exact-active {
  color:royalblue;
}

</style>