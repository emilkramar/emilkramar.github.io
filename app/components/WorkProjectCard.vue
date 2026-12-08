<script setup lang="ts">
defineProps<{
  title: string
  eyebrow: string
  blurb: string
  visual: string
  tone: string
  slug?: string
  href?: string
  image?: string
  caseLabel?: string
}>()
</script>

<template>
  <li class="group rounded-sm bg-canvas">
    <NuxtLink
      v-if="slug"
      :to="`/work/${slug}`"
      class="block rounded-sm outline-offset-4"
    >
      <div
        class="relative aspect-[3/2] overflow-hidden rounded-sm bg-gradient-to-br"
        :class="tone"
        role="img"
        :aria-label="visual"
      >
        <img
          v-if="image"
          :src="image"
          :alt="title"
          class="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
        >
        <div
          class="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20"
          :class="image ? 'group-hover:opacity-0' : ''"
          aria-hidden="true"
        />
        <p
          class="absolute inset-0 flex items-center justify-center px-4 text-center text-[clamp(1.25rem,2.4vw,1.75rem)] font-semibold tracking-[0.18em] text-on-primary/90 transition-all duration-500 ease-out group-hover:scale-110 group-hover:tracking-[0.28em]"
          :class="image ? 'group-hover:opacity-0 group-hover:scale-100' : ''"
        >
          {{ visual }}
        </p>
      </div>
      <div class="pt-3">
        <p class="type-eyebrow mb-2">
          {{ eyebrow }}
        </p>
        <h3 class="type-heading-s mb-2">
          {{ title }}
        </h3>
        <p class="type-body-md text-charcoal">
          {{ blurb }}
        </p>
        <p
          v-if="caseLabel"
          class="type-label mt-3 text-ink underline decoration-hairline underline-offset-4 transition-colors group-hover:decoration-ink"
        >
          {{ caseLabel }}
        </p>
      </div>
    </NuxtLink>

    <a
      v-else-if="href"
      :href="href"
      target="_blank"
      rel="noopener noreferrer"
      class="block rounded-sm outline-offset-4"
    >
      <div
        class="relative aspect-[3/2] overflow-hidden rounded-sm bg-gradient-to-br"
        :class="tone"
        role="img"
        :aria-label="visual"
      >
        <div
          class="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20"
          aria-hidden="true"
        />
        <p
          class="absolute inset-0 flex items-center justify-center px-4 text-center text-[clamp(1.25rem,2.4vw,1.75rem)] font-semibold tracking-[0.18em] text-on-primary/90 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:tracking-[0.28em]"
        >
          {{ visual }}
        </p>
      </div>
      <div class="pt-3">
        <p class="type-eyebrow mb-2">
          {{ eyebrow }}
        </p>
        <h3 class="type-heading-s mb-2">
          {{ title }}
        </h3>
        <p class="type-body-md text-charcoal">
          {{ blurb }}
        </p>
        <p
          v-if="caseLabel"
          class="type-label mt-3 text-ink underline decoration-hairline underline-offset-4 transition-colors group-hover:decoration-ink"
        >
          {{ caseLabel }}
        </p>
      </div>
    </a>

    <div v-else>
      <div
        class="relative aspect-[3/2] overflow-hidden rounded-sm bg-gradient-to-br"
        :class="tone"
        role="img"
        :aria-label="visual"
      >
        <div
          class="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20"
          aria-hidden="true"
        />
        <p
          class="absolute inset-0 flex items-center justify-center px-4 text-center text-[clamp(1.25rem,2.4vw,1.75rem)] font-semibold tracking-[0.18em] text-on-primary/90 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:tracking-[0.28em]"
        >
          {{ visual }}
        </p>
      </div>
      <div class="pt-3">
        <p class="type-eyebrow mb-2">
          {{ eyebrow }}
        </p>
        <h3 class="type-heading-s mb-2">
          {{ title }}
        </h3>
        <p class="type-body-md text-charcoal">
          {{ blurb }}
        </p>
      </div>
    </div>
  </li>
</template>
