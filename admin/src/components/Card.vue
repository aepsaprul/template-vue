<template>
  <div class="card shadow-sm h-100">
    <div class="card-body">
      <div class="d-flex align-items-center">
        <div class="flex-grow-1">
          <h6 class="text-muted text-uppercase fw-bold mb-2">{{ props.title }}</h6>
          <h2 class="fw-bolder mb-0">{{ props.value }}</h2>
        </div>
        <div class="flex-shrink-0">
          <div :class="['icon-shape', 'bg-' + props.color, 'text-white', 'rounded-circle']">
            <i :class="['bi', props.icon]"></i>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  title: {
    type: String,
    default: 'Title'
  },
  value: {
    type: [String, Number],
    default: '0'
  },
  icon: {
    type: String,
    default: 'bi-question-circle'
  },
  color: {
    type: String,
    default: 'primary'
  }
});
</script>

<style scoped>
.icon-shape {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
}
.icon-shape .bi {
  font-size: 1.5rem;
}
</style>