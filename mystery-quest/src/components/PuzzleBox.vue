<script setup>
import { ref } from 'vue'
const props = defineProps({ title: String, question: String, placeholder: String, answer: String, solved: Boolean, success: String })
const emit = defineEmits(['solved'])
const input = ref('')
const error = ref(false)
function check() {
  if (input.value.trim().toLowerCase().replaceAll('ё', 'е') === props.answer) {
    error.value = false
    emit('solved')
  } else { error.value = true }
}
</script>
<template>
  <div class="puzzle"><div class="puzzle-title">✧ {{ title }}</div><p>{{ question }}</p><div v-if="solved" class="success" role="status">✓ {{ success }}</div><div v-else><div class="answer"><input v-model="input" :placeholder="placeholder" :aria-label="question" @keyup.enter="check"><button @click="check" aria-label="Проверить ответ">→</button></div><p v-if="error" class="error" role="alert">Ответ неверный. Попробуйте ещё раз.</p><p v-else class="hint">Введите ответ и нажмите на стрелку.</p></div></div>
</template>
