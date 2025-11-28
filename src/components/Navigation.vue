<template>
  <nav class="bg-slate-600 shadow-lg h-20 flex items-center">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div class="flex justify-between h-16">
        <!-- Logo 區域 -->
        <div class="flex items-center">
          <router-link
            to="/"
            class="items-center"
          >
            <span class="text-3xl font-semibold text-white">PSphere</span>
          </router-link>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex md:items-center md:space-x-4">
          <router-link
            v-for="item in navigation"
            :key="item.path"
            :to="item.path"
            class="px-3 py-2 rounded-md text-sm font-medium transition-colors text-white hover:bg-slate-700"
            active-class="bg-slate-500"
          >
            {{ item.name }}
          </router-link>
        </div>

        <!-- Right side actions -->
        <div class="hidden md:flex md:items-center md:space-x-4">
          <button
            @click="handleLogout"
            class="px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 rounded-md transition-colors"
          >
            登出
          </button>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden flex items-center">
          <button
            @click="toggleMenu"
            class="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
            aria-expanded="false"
          >
            <span class="sr-only">開啟主選單</span>
            <!-- Hamburger icon -->
            <svg
              v-if="!isMenuOpen"
              class="block h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <!-- Close icon -->
            <svg
              v-else
              class="block h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile menu -->
    <div v-if="isMenuOpen" class="md:hidden">
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-600 border-t border-slate-500">
        <router-link
          v-for="item in navigation"
          :key="item.path"
          :to="item.path"
          class="block px-3 py-2 rounded-md text-base font-medium transition-colors text-white hover:bg-slate-700"
          active-class="bg-slate-500"
          @click="toggleMenu"
        >
          {{ item.name }}
        </router-link>
        <button
          @click="handleLogout"
          class="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white hover:bg-slate-700 transition-colors"
        >
          登出
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const router = useRouter()

const isMenuOpen = ref(false)

const navigation = [
  { name: '首頁', path: '/' },
  { name: '關於我們', path: '/aboutUs' },
  { name: '聯絡我們', path: '/contact' }
]

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const handleLogout = () => {
  // TODO: 實作登出邏輯
  router.push('/login')
  isMenuOpen.value = false
}
</script>



<style scoped>
/* 確保按鈕樣式正確 */
button {
  cursor: pointer;
}
</style>

