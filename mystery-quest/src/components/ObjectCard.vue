<script setup>
defineProps({ object: Object, active: Boolean })
defineEmits(['select'])
</script>
<template>
  <button class="object-card" :class="{ active }" @click="$emit('select')"><span class="object-icon">{{ object.icon }}</span><span class="object-number">{{ object.number }}</span><strong>{{ object.name }}</strong><small>ОСМОТРЕТЬ ↗</small></button>
</template>
