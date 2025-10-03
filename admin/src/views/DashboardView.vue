<template>
  <div>
    <h1 class="mb-4">Dashboard</h1>
    
    <div v-if="dashboardStore.loading" class="text-center">
      <p>Loading data...</p>
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
    
    <div v-else-if="dashboardStore.error" class="alert alert-danger">
      {{ dashboardStore.error }}
    </div>

    <div v-else-if="dashboardStore.stats" class="row">
      <div class="col-md-6 col-xl-3 mb-4">
        <Card 
          title="Penjualan Hari Ini" 
          :value="dashboardStore.stats.sales"
          icon="bi-cart-fill" 
          color="primary" 
        />
      </div>
      <div class="col-md-6 col-xl-3 mb-4">
        <Card 
          title="Total Pendapatan" 
          :value="dashboardStore.stats.revenue"
          icon="bi-currency-dollar" 
          color="success" 
        />
      </div>
      <div class="col-md-6 col-xl-3 mb-4">
        <Card 
          title="Pelanggan Baru" 
          :value="dashboardStore.stats.newCustomers"
          icon="bi-person-plus-fill" 
          color="info" 
        />
      </div>
      <div class="col-md-6 col-xl-3 mb-4">
        <Card 
          title="Pesanan Tertunda" 
          :value="dashboardStore.stats.pendingOrders"
          icon="bi-exclamation-triangle-fill" 
          color="warning" 
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useDashboardStore } from '../stores/dashboardStore'
import Card from '../components/Card.vue'

// Inisialisasi store
const dashboardStore = useDashboardStore()

// Panggil action untuk fetch data saat komponen dimuat
onMounted(() => {
  dashboardStore.fetchStats()
})
</script>