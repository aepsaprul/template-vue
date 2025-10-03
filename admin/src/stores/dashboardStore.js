import { defineStore } from 'pinia'

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({
    stats: null, // Mulai dengan null untuk loading state
    loading: false,
    error: null
  }),
  actions: {
    async fetchStats() {
      this.loading = true
      this.error = null
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!response.ok) throw new Error('Gagal mengambil data')
        const data = await response.json()
        
        // Simulasikan data lain dan gabungkan dengan data dari API
        this.stats = {
          sales: 150,
          revenue: '$12,500',
          newCustomers: data.length, // <-- Data dari API
          pendingOrders: 5
        }
      } catch (e) {
        this.error = e.message
      } finally {
        this.loading = false
      }
    }
  }
})