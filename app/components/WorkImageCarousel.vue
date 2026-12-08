<script setup lang="ts">
const props = defineProps<{
  items: readonly {
    src: string
    alt: string
    caption: string
  }[]
  intervalMs?: number
}>()

const active = ref(0)
const paused = ref(false)
const reduceMotion = ref(false)

const count = computed(() => props.items.length)
const activeItem = computed(() => props.items[active.value])

function goTo(index: number) {
  if (count.value === 0) return
  active.value = ((index % count.value) + count.value) % count.value
}

function next() {
  goTo(active.value + 1)
}

function prev() {
  goTo(active.value - 1)
}

function relativeOffset(index: number) {
  if (count.value === 0) return 0
  let delta = index - active.value
  const half = Math.floor(count.value / 2)
  if (delta > half) delta -= count.value
  if (delta < -half) delta += count.value
  return delta
}

function slideClass(index: number) {
  const offset = relativeOffset(index)
  if (offset === 0) {
    return 'z-20 translate-x-0 scale-100 opacity-100'
  }
  if (offset === -1) {
    return 'z-10 -translate-x-[42%] scale-[0.82] opacity-35'
  }
  if (offset === 1) {
    return 'z-10 translate-x-[42%] scale-[0.82] opacity-35'
  }
  return 'z-0 scale-75 opacity-0 pointer-events-none'
}

onMounted(() => {
  reduceMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
})

watchEffect((onCleanup) => {
  if (import.meta.server || reduceMotion.value || paused.value || count.value < 2) return

  const id = window.setInterval(() => {
    next()
  }, props.intervalMs ?? 5000)

  onCleanup(() => window.clearInterval(id))
})
</script>

<template>
  <div
    class="relative"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <div class="relative mx-auto aspect-[16/9] max-w-5xl overflow-visible">
      <div
        v-for="(item, index) in items"
        :key="item.src"
        class="absolute inset-[8%] overflow-hidden rounded-sm border border-hairline bg-canvas portrait-shadow transition-[transform,opacity] duration-500 ease-out"
        :class="slideClass(index)"
        :aria-hidden="index !== active"
      >
        <img
          :src="item.src"
          :alt="index === active ? item.alt : ''"
          class="h-full w-full object-cover object-top"
          width="1600"
          height="900"
          :loading="index === 0 ? 'eager' : 'lazy'"
        >
        <div
          v-if="index === active"
          class="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 via-ink/45 to-transparent px-5 pb-5 pt-16 sm:px-7 sm:pb-6"
        >
          <p class="type-body-md max-w-2xl text-on-primary">
            {{ item.caption }}
          </p>
        </div>
      </div>
    </div>

    <div class="mt-8 flex items-center justify-center gap-4">
      <button
        type="button"
        class="btn-outline px-4 py-2"
        :aria-label="'Previous image'"
        @click="prev"
      >
        ←
      </button>

      <div class="flex items-center gap-2" role="tablist" aria-label="Gallery slides">
        <button
          v-for="(item, index) in items"
          :key="`dot-${item.src}`"
          type="button"
          class="h-2 w-2 rounded-full transition-colors"
          :class="index === active ? 'bg-ink' : 'bg-hairline hover:bg-ash'"
          :aria-label="`Show image ${index + 1}`"
          :aria-selected="index === active"
          role="tab"
          @click="goTo(index)"
        />
      </div>

      <button
        type="button"
        class="btn-outline px-4 py-2"
        :aria-label="'Next image'"
        @click="next"
      >
        →
      </button>
    </div>

    <p class="sr-only" aria-live="polite">
      {{ activeItem?.caption }}
    </p>
  </div>
</template>
