import { defineStore } from 'pinia'

export const useOrdersStore = defineStore('orders', {
  state: () => ({
    orders: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchOrders() {
      this.loading = true
      this.error = null
      try {
        // Kita ambil 15 data post pertama sebagai data pesanan
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=15')
        if (!response.ok) throw new Error('Gagal mengambil data pesanan')
        const data = await response.json()
        this.orders = data
      } catch (e) {
        this.error = e.message
      } finally {
        this.loading = false
      }
    }
  }
})