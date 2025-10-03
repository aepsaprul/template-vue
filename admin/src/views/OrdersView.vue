<template>
  <div>
    <h1 class="mb-4">Manajemen Pesanan</h1>

    <div class="card shadow-sm">
      <div class="card-body">
        <div v-if="ordersStore.loading" class="text-center my-5">
          <div class="spinner-border" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
        <div v-else-if="ordersStore.error" class="alert alert-danger">
          {{ ordersStore.error }}
        </div>
        <DataTable v-else :columns="tableColumns" :data="ordersStore.orders" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useOrdersStore } from '../stores/ordersStore'
import DataTable from '../components/DataTable.vue'

// Definisikan kolom yang ingin ditampilkan di tabel
const tableColumns = [
  { key: 'id', label: 'Order ID' },
  { key: 'userId', label: 'Customer ID' },
  { key: 'title', label: 'Detail Pesanan' }
]

const ordersStore = useOrdersStore()

onMounted(() => {
  ordersStore.fetchOrders()
})
</script>