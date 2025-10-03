<template>
  <div id="wrapper" class="d-flex" :class="{ toggled: isSidebarToggled }">
    <Sidebar />
    <div id="page-content-wrapper">
      <Navbar @toggle-sidebar="toggleSidebar" />
      <main class="container-fluid p-4">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from './components/Sidebar.vue'
import Navbar from './components/Navbar.vue'

// 1. Definisikan state dan fungsi toggle
const isSidebarToggled = ref(false)

const toggleSidebar = () => {
  isSidebarToggled.value = !isSidebarToggled.value
}

const route = useRoute()

// Awasi perubahan route.path dan tutup sidebar jika berubah
watch(() => route.path, () => {
  isSidebarToggled.value = false
})
</script>

<style>
/* (Salin ulang semua CSS dari Tahap 2, lalu tambahkan/modifikasi yang di bawah) */
body {
  background-color: #f8f9fa;
}

#wrapper {
  overflow-x: hidden;
}

#page-content-wrapper {
  min-width: 0; /* Modifikasi dari 100vw */
  width: 100%;
  transition: margin-left 0.3s ease;
  margin-left: 250px;
}

#wrapper.toggled #page-content-wrapper {
  margin-left: 0;
}

/* Sembunyikan sidebar di desktop saat toggled */
#wrapper.toggled .sidebar {
  margin-left: -250px;
}

/* Modifikasi untuk mobile */
@media (max-width: 768px) {
  #page-content-wrapper {
    margin-left: 0;
  }
  
  .sidebar {
    /* Sembunyikan di luar layar secara default di mobile */
    margin-left: -250px; 
  }

  #wrapper.toggled .sidebar {
    /* Tampilkan kembali saat toggled */
    margin-left: 0;
  }
}
</style>