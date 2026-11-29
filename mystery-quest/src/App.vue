<script setup>
import { ref, computed } from 'vue'
import ObjectCard from './components/ObjectCard.vue'
import PuzzleBox from './components/PuzzleBox.vue'
const screen = ref('start')
const selected = ref(null)
const solved = ref({ clock: false, cabinet: false })
    const objects = [
      { id: 'table', number: '01', icon: '☾', name: 'Письменный стол', label: 'ЗАПИСКА ХРАНИТЕЛЯ', description: 'На пожелтевшем листе написано: «Возьми число лучей на нарисованной звезде и прибавь количество лун рядом с ней. Это час, который остановил время».' },
      { id: 'picture', number: '02', icon: '✦', name: 'Звёздная карта', label: 'РИСУНОК НА СТЕНЕ', description: 'На карте сияет звезда с шестью лучами. Рядом художник изобразил две маленькие луны. Под рисунком подпись: «Всё начинается здесь».' },
      { id: 'clock', number: '03', icon: '◷', name: 'Старинные часы', label: 'ПЕРВАЯ ПЕЧАТЬ', description: 'Стрелки остановились, а на циферблате виднеется надпись: «Найди час в записке и на карте». На корпусе — небольшое колесо с цифрами.' },
      { id: 'cabinet', number: '04', icon: '▤', name: 'Шкаф с книгами', label: 'ВТОРАЯ ПЕЧАТЬ', description: 'На дверце шкафа выгравирована фраза: «Ответ сокрыт в механизме времени». Под ней — замок с буквами.' },
      { id: 'door', number: '05', icon: '♧', name: 'Дверь наружу', label: 'ПУТЬ К СВОБОДЕ', description: 'Тяжёлая дверь заперта на две печати. Рядом с замочной скважиной мерцают два тусклых огонька.' }
    ];
const currentObject = computed(() => objects.find(object => object.id === selected.value))
const solvedCount = computed(() => Number(solved.value.clock) + Number(solved.value.cabinet))
function startGame() { screen.value = 'game' }
function resetGame() { selected.value = null; solved.value = { clock: false, cabinet: false }; screen.value = 'start' }
</script>
<template>
<main>
<div class="shell">
      <header class="topline"><span>✦ АРХИВ НЕБА</span><span>ИНТЕРАКТИВНЫЙ КВЕСТ</span></header>

      <section v-if="screen === 'start'" class="intro">
        <div class="eyebrow">ГЛАВА 01 · ЗАБЫТАЯ ОБСЕРВАТОРИЯ</div>
        <div class="orbit" aria-hidden="true"><span>✦</span></div>
        <h1>Там, где<br><em>гаснут звёзды</em></h1>
        <p>Вы просыпаетесь в заброшенной обсерватории. Дверь заперта, а её хранитель оставил после себя лишь странные записи. Исследуйте комнату и найдите путь наружу до рассвета.</p>
        <button class="primary" @click="startGame">Начать игру <span>↗</span></button>
        <div class="intro-foot">✧ &nbsp; ДВЕ ЗАГАДКИ &nbsp; · &nbsp; ОДИН ВЫХОД</div>
      </section>

      <section v-else-if="screen === 'game'" class="game">
        <div class="game-heading"><div><div class="eyebrow">ВЫ В ОБСЕРВАТОРИИ</div><h1>Комната <em>хранителя</em></h1></div><div class="progress">РАЗГАДАНО <strong>{{ solvedCount }} / 2</strong></div></div>
        <p class="lead">Лунный свет ложится на пыльные предметы. Осмотритесь: возможно, каждый из них хранит часть ответа.</p>
        <div class="layout">
          <div><div class="section-label"><span>01 / ОСМОТРИТЕ КОМНАТУ</span><span>ВЫБЕРИТЕ ПРЕДМЕТ</span></div>
            <div class="objects"><object-card v-for="object in objects" :key="object.id" :object="object" :active="selected === object.id" @select="selected = object.id"></object-card></div>
          </div>
          <div class="detail"><div class="section-label">02 / ВАША НАХОДКА</div>
            <div v-if="currentObject" :key="currentObject.id" class="detail-content">
              <div class="detail-icon">{{ currentObject.icon }}</div><div class="eyebrow">{{ currentObject.label }}</div><h2>{{ currentObject.name }}</h2><p>{{ currentObject.description }}</p>
              <puzzle-box v-if="currentObject.id === 'clock'" title="Загадка часов" question="Какое число нужно выставить на часах?" placeholder="Введите число" answer="8" :solved="solved.clock" success="Механизм щёлкнул. Внутри записка: «Ключ ко второй печати — имя спутника Земли»." @solved="solved.clock = true"></puzzle-box>
              <puzzle-box v-if="currentObject.id === 'cabinet'" title="Загадка шкафа" question="Назовите спутник Земли одним словом." placeholder="Введите слово" answer="луна" :solved="solved.cabinet" success="Шкаф открылся. Внутри — серебряный ключ от двери." @solved="solved.cabinet = true"></puzzle-box>
              <div v-if="currentObject.id === 'door'" class="door-action"><p v-if="solvedCount < 2" class="hint">Печати ещё держат дверь. Решите обе загадки, чтобы открыть её.</p><button v-else class="primary" @click="screen = 'finish'">Открыть дверь <span>↗</span></button></div>
            </div>
            <div v-else class="empty"><span>✧</span><p>Выберите предмет слева,<br>чтобы рассмотреть его ближе.</p></div>
          </div>
        </div>
      </section>

      <section v-else class="intro finish"><div class="eyebrow">ИСТОРИЯ ЗАВЕРШЕНА</div><div class="orbit" aria-hidden="true"><span>☼</span></div><h1>Навстречу <em>рассвету</em></h1><p>Ключ поворачивается, и дверь бесшумно открывается. За порогом уже светлеет небо. Вы разгадали тайну хранителя и выбрались из обсерватории.</p><div class="success">✦ &nbsp; КВЕСТ ПРОЙДЕН</div><button class="primary" @click="resetGame">Начать заново <span>↗</span></button></section>
      <footer><span>ОБСЕРВАТОРИЯ ЗАБЫТЫХ ЗВЁЗД</span><span>✦ &nbsp; СЛЕДУЙТЕ ЗА СВЕТОМ</span></footer>
    </div>
  
</main>
</template>

