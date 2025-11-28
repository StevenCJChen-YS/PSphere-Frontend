<script setup>
import Navigation from '../components/Navigation.vue'
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Navigation -->
    <Navigation />
    
    <!-- Main Content -->
    <main class="px-4 sm:px-6 ">
      <router-view />
    </main>
  </div>
</template>

