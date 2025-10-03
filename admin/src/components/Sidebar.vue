<template>
  <nav class="sidebar bg-dark">
    <div class="sidebar-header">
      <router-link to="/" class="navbar-brand text-white">
        <i class="bi bi-speedometer2"></i> Admin Panel
      </router-link>
    </div>
    <ul class="nav flex-column">
      <li class="nav-item">
        <router-link to="/" class="nav-link">
          <i class="bi bi-house"></i> Dashboard
        </router-link>
      </li>
      <li class="nav-item">
        <router-link to="/orders" class="nav-link">
          <i class="bi bi-file-earmark"></i> Orders
        </router-link>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#">
          <i class="bi bi-cart"></i> Products
        </a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#">
          <i class="bi bi-people"></i> Customers
        </a>
      </li>
    </ul>
  </nav>
</template>

<script>
export default {
  name: 'Sidebar'
}
</script>

<style scoped>
/* ... (CSS dari tahap 2) ... */
.sidebar {
  width: 250px;
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  padding: 1rem;
  transition: margin-left 0.3s ease; /* <-- Tambahkan baris ini */
  z-index: 1000; /* Pastikan sidebar di atas konten lain di mobile */
}

.sidebar-header {
  padding-bottom: 1rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid #495057;
}

.nav-link {
  color: #adb5bd;
  transition: all 0.2s;
}

.nav-link:hover {
  color: #ffffff;
  background-color: #495057;
  border-radius: 5px;
}

/* Style untuk link yang aktif */
.router-link-exact-active {
  color: #ffffff;
  background-color: #495057;
  border-radius: 5px;
}

.nav-link .bi {
  margin-right: 0.5rem;
}
</style>