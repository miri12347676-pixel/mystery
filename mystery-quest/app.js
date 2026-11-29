const { createApp, ref, computed } = Vue;

const ObjectCard = {
  props: ['object', 'active'],
  emits: ['select'],
  template: `<button class="object-card" :class="{ active }" @click="$emit('select')"><span class="object-icon">{{ object.icon }}</span><span class="object-number">{{ object.number }}</span><strong>{{ object.name }}</strong><small>ОСМОТРЕТЬ ↗</small></button>`
};

const PuzzleBox = {
  props: ['title', 'question', 'placeholder', 'answer', 'solved', 'success'],
  emits: ['solved'],
  setup(props, { emit }) {
    const input = ref('');
    const error = ref(false);
    function check() {
      if (input.value.trim().toLowerCase().replaceAll('ё', 'е') === props.answer) {
        error.value = false;
        emit('solved');
      } else {
        error.value = true;
      }
    }
    return { input, error, check };
  },
  template: `<div class="puzzle"><div class="puzzle-title">✧ {{ title }}</div><p>{{ question }}</p><div v-if="solved" class="success" role="status">✓ {{ success }}</div><div v-else><div class="answer"><input v-model="input" :placeholder="placeholder" :aria-label="question" @keyup.enter="check"><button @click="check" aria-label="Проверить ответ">→</button></div><p v-if="error" class="error" role="alert">Ответ неверный. Попробуйте ещё раз.</p><p v-else class="hint">Введите ответ и нажмите на стрелку.</p></div></div>`
};

createApp({
  components: { ObjectCard, PuzzleBox },
  setup() {
    const screen = ref('start');
    const selected = ref(null);
    const solved = ref({ clock: false, cabinet: false });
    const objects = [
      { id: 'table', number: '01', icon: '☾', name: 'Письменный стол', label: 'ЗАПИСКА ХРАНИТЕЛЯ', description: 'На пожелтевшем листе написано: «Возьми число лучей на нарисованной звезде и прибавь количество лун рядом с ней. Это час, который остановил время».' },
      { id: 'picture', number: '02', icon: '✦', name: 'Звёздная карта', label: 'РИСУНОК НА СТЕНЕ', description: 'На карте сияет звезда с шестью лучами. Рядом художник изобразил две маленькие луны. Под рисунком подпись: «Всё начинается здесь».' },
      { id: 'clock', number: '03', icon: '◷', name: 'Старинные часы', label: 'ПЕРВАЯ ПЕЧАТЬ', description: 'Стрелки остановились, а на циферблате виднеется надпись: «Найди час в записке и на карте». На корпусе — небольшое колесо с цифрами.' },
      { id: 'cabinet', number: '04', icon: '▤', name: 'Шкаф с книгами', label: 'ВТОРАЯ ПЕЧАТЬ', description: 'На дверце шкафа выгравирована фраза: «Ответ сокрыт в механизме времени». Под ней — замок с буквами.' },
      { id: 'door', number: '05', icon: '♧', name: 'Дверь наружу', label: 'ПУТЬ К СВОБОДЕ', description: 'Тяжёлая дверь заперта на две печати. Рядом с замочной скважиной мерцают два тусклых огонька.' }
    ];
    const currentObject = computed(() => objects.find(object => object.id === selected.value));
    const solvedCount = computed(() => Number(solved.value.clock) + Number(solved.value.cabinet));
    function startGame() { screen.value = 'game'; }
    function resetGame() { selected.value = null; solved.value = { clock: false, cabinet: false }; screen.value = 'start'; }
    return { screen, selected, solved, objects, currentObject, solvedCount, startGame, resetGame };
  }
}).mount('#app');
