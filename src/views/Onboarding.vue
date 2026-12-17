<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../store'
import { GRADES } from '../data/content'
import Mochi from '../components/Mochi.vue'
import { sfx } from '../sound'

const router = useRouter()
const step = ref(0)
const name = ref('')
const grade = ref(null)

function next() { sfx.tap(); step.value++ }
function finish() {
  sfx.chime()
  store.setProfile(name.value, grade.value)
  router.replace('/home')
}
</script>

<template>
  <div class="screen d-flex flex-column" style="min-height:100dvh">
    <div class="text-center mt-4 mb-3">
      <div class="d-inline-block bob position-relative">
        <span class="star twinkle" style="left:-26px;top:20px">⭐</span>
        <span class="star twinkle" style="right:-20px;top:-4px;animation-delay:.6s">✨</span>
        <Mochi :mood="step === 0 ? 'happy' : step === 1 ? 'read' : 'study'" :size="190" />
      </div>
    </div>

    <transition name="fade" mode="out-in">
      <div v-if="step === 0" key="0" class="text-center flex-grow-1 d-flex flex-column">
        <h1 class="display-5 fw-bold mb-2">Study &amp; Quest</h1>
        <p class="fs-5 text-muted-sq mb-4">Hi, I'm <b style="color:var(--sq-accent)">Mochi</b>! Study with me and unlock fun little games after every session.</p>
        <div class="mt-auto d-grid"><button class="btn btn-sq" @click="next">Let's go!</button></div>
      </div>

      <div v-else-if="step === 1" key="1" class="flex-grow-1 d-flex flex-column">
        <h2 class="text-center mb-3">What should I call you?</h2>
        <input v-model="name" class="form-control sq-input text-center mb-3" placeholder="Your name" maxlength="20" autofocus @keyup.enter="name.trim() && next()" />
        <div class="mt-auto d-grid"><button class="btn btn-sq" :disabled="!name.trim()" @click="next">Next</button></div>
      </div>

      <div v-else key="2" class="flex-grow-1 d-flex flex-column">
        <h2 class="text-center mb-1">What grade are you in?</h2>
        <p class="text-center text-muted-sq mb-3">I'll pick session lengths, topics and games for you.</p>
        <div class="row g-2 mb-4">
          <div v-for="g in GRADES" :key="g" class="col-3">
            <button class="choice w-100 py-3 fs-5" :class="{ active: grade === g }" @click="grade = g; sfx.tap()">{{ g }}</button>
          </div>
        </div>
        <div class="mt-auto d-grid"><button class="btn btn-sq" :disabled="!grade" @click="finish">Start studying</button></div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.star { position: absolute; font-size: 26px; }
</style>
