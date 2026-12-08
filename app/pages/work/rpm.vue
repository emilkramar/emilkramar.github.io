<script setup lang="ts">
const { t } = useLocale()

useHead(() => ({
  title: t.value.rpm.meta.title,
  meta: [
    {
      name: 'description',
      content: t.value.rpm.meta.description,
    },
  ],
}))
</script>

<template>
  <div>
    <section class="border-b border-hairline">
      <div class="mx-auto max-w-[1280px] px-6 pt-14 pb-16 md:pt-20 md:pb-20">
        <p class="type-eyebrow mb-5 text-graphite">
          {{ t.rpm.hero.eyebrow }}
        </p>
        <h1 class="type-display mb-6 text-[clamp(2.5rem,6vw,3.75rem)]">
          {{ t.rpm.hero.title }}
        </h1>
        <span class="mb-7 block h-px w-20 bg-ink" aria-hidden="true" />
        <p class="type-body-lg mb-10 max-w-2xl text-charcoal">
          {{ t.rpm.hero.summary }}
        </p>
        <div class="flex flex-wrap gap-3">
          <NuxtLink to="/#work" class="btn-primary">
            {{ t.rpm.hero.back }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="overflow-x-clip py-[var(--spacing-section)]">
      <div class="mx-auto max-w-[1280px] px-6">
        <h2 class="type-heading-l mb-10">
          {{ t.rpm.gallery.title }}
        </h2>
        <WorkImageCarousel :items="t.rpm.gallery.items" />
      </div>
    </section>

    <section class="border-t border-hairline bg-soft-cloud py-[var(--spacing-section)]">
      <div class="mx-auto max-w-[1280px] px-6">
        <div class="grid gap-8 md:grid-cols-12">
          <div class="md:col-span-4">
            <h2 class="type-heading-l">
              {{ t.rpm.overview.title }}
            </h2>
          </div>
          <div class="md:col-span-8">
            <p class="type-body-lg text-charcoal">
              {{ t.rpm.overview.body }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-[1280px] px-6 py-[var(--spacing-section)]">
      <h2 class="type-heading-l mb-10">
        {{ t.rpm.pipeline.title }}
      </h2>
      <ol class="grid gap-4">
        <li
          v-for="(item, index) in t.rpm.pipeline.items"
          :key="item.step"
          class="grid gap-3 rounded-sm border border-hairline bg-canvas p-5 sm:grid-cols-[7rem_1fr] sm:gap-6"
        >
          <div>
            <p class="type-eyebrow mb-1 text-graphite">
              {{ String(index + 1).padStart(2, '0') }}
            </p>
            <h3 class="type-heading-s">
              {{ item.step }}
            </h3>
          </div>
          <p class="type-body-md text-charcoal">
            {{ item.body }}
          </p>
        </li>
      </ol>
    </section>

    <section class="bg-soft-cloud py-[var(--spacing-section)]">
      <div class="mx-auto max-w-[1280px] px-6">
        <h2 class="type-heading-l mb-10">
          {{ t.rpm.built.title }}
        </h2>
        <ul class="grid gap-4 md:grid-cols-2">
          <li
            v-for="item in t.rpm.built.items"
            :key="item"
            class="flex gap-3 rounded-sm border border-hairline bg-canvas p-5"
          >
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" aria-hidden="true" />
            <p class="type-body-md text-charcoal">
              {{ item }}
            </p>
          </li>
        </ul>
      </div>
    </section>

    <section class="mx-auto max-w-[1280px] px-6 py-[var(--spacing-section)]">
      <h2 class="type-heading-l mb-10">
        {{ t.rpm.stack.title }}
      </h2>
      <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h3 class="type-label mb-4">
            {{ t.rpm.stack.desktop.title }}
          </h3>
          <ul class="flex flex-wrap gap-2">
            <li
              v-for="item in t.rpm.stack.desktop.items"
              :key="item"
              class="rounded-full bg-soft-cloud px-4 py-2 type-label text-ink"
            >
              {{ item }}
            </li>
          </ul>
        </div>
        <div>
          <h3 class="type-label mb-4">
            {{ t.rpm.stack.simulation.title }}
          </h3>
          <ul class="flex flex-wrap gap-2">
            <li
              v-for="item in t.rpm.stack.simulation.items"
              :key="item"
              class="rounded-full bg-soft-cloud px-4 py-2 type-label text-ink"
            >
              {{ item }}
            </li>
          </ul>
        </div>
        <div>
          <h3 class="type-label mb-4">
            {{ t.rpm.stack.print.title }}
          </h3>
          <ul class="flex flex-wrap gap-2">
            <li
              v-for="item in t.rpm.stack.print.items"
              :key="item"
              class="rounded-full bg-soft-cloud px-4 py-2 type-label text-ink"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

  </div>
</template>
