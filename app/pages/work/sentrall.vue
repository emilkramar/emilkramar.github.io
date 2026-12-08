<script setup lang="ts">
const { t } = useLocale()

useHead(() => ({
  title: t.value.sentrall.meta.title,
  meta: [
    {
      name: 'description',
      content: t.value.sentrall.meta.description,
    },
  ],
}))
</script>

<template>
  <div>
    <section class="border-b border-hairline">
      <div class="mx-auto max-w-[1280px] px-6 pt-14 pb-16 md:pt-20 md:pb-20">
        <p class="type-eyebrow mb-5 text-graphite">
          {{ t.sentrall.hero.eyebrow }}
        </p>
        <h1 class="type-display mb-6 text-[clamp(2.5rem,6vw,3.75rem)]">
          {{ t.sentrall.hero.title }}
        </h1>
        <span class="mb-7 block h-px w-20 bg-ink" aria-hidden="true" />
        <p class="type-body-lg mb-10 max-w-2xl text-charcoal">
          {{ t.sentrall.hero.summary }}
        </p>
        <div class="flex flex-wrap gap-3">
          <a
            :href="t.sentrall.demo.url"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary"
          >
            {{ t.sentrall.hero.liveDemo }}
          </a>
          <NuxtLink to="/#work" class="btn-outline">
            {{ t.sentrall.hero.back }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-[1280px] px-6 py-[var(--spacing-section)]">
      <div class="grid gap-8 md:grid-cols-12">
        <div class="md:col-span-4">
          <h2 class="type-heading-l">
            {{ t.sentrall.overview.title }}
          </h2>
        </div>
        <div class="md:col-span-8">
          <p class="type-body-lg text-charcoal">
            {{ t.sentrall.overview.body }}
          </p>
        </div>
      </div>
    </section>

    <section class="bg-soft-cloud py-[var(--spacing-section)]">
      <div class="mx-auto max-w-[1280px] px-6">
        <h2 class="type-heading-l mb-10">
          {{ t.sentrall.built.title }}
        </h2>
        <ul class="grid gap-4 md:grid-cols-2">
          <li
            v-for="item in t.sentrall.built.items"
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
        {{ t.sentrall.stack.title }}
      </h2>
      <div class="grid gap-10 sm:grid-cols-2">
        <div>
          <h3 class="type-label mb-4">
            {{ t.sentrall.stack.frontend.title }}
          </h3>
          <ul class="flex flex-wrap gap-2">
            <li
              v-for="item in t.sentrall.stack.frontend.items"
              :key="item"
              class="rounded-full bg-soft-cloud px-4 py-2 type-label text-ink"
            >
              {{ item }}
            </li>
          </ul>
        </div>
        <div>
          <h3 class="type-label mb-4">
            {{ t.sentrall.stack.backend.title }}
          </h3>
          <ul class="flex flex-wrap gap-2">
            <li
              v-for="item in t.sentrall.stack.backend.items"
              :key="item"
              class="rounded-full bg-soft-cloud px-4 py-2 type-label text-ink"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="border-t border-hairline bg-soft-cloud py-[var(--spacing-section)]">
      <div class="mx-auto max-w-[1280px] px-6">
        <div class="grid gap-8 md:grid-cols-12 md:items-end">
          <div class="md:col-span-7">
            <h2 class="type-heading-l mb-4">
              {{ t.sentrall.demo.title }}
            </h2>
            <p class="type-body-lg mb-8 max-w-2xl text-charcoal">
              {{ t.sentrall.demo.body }}
            </p>
            <dl class="mb-8 grid gap-4 sm:grid-cols-2">
              <div class="rounded-sm border border-hairline bg-canvas p-4">
                <dt class="type-eyebrow mb-2">
                  {{ t.sentrall.demo.emailLabel }}
                </dt>
                <dd class="type-body-md break-all text-ink">
                  {{ t.sentrall.demo.email }}
                </dd>
              </div>
              <div class="rounded-sm border border-hairline bg-canvas p-4">
                <dt class="type-eyebrow mb-2">
                  {{ t.sentrall.demo.passwordLabel }}
                </dt>
                <dd class="type-body-md text-ink">
                  {{ t.sentrall.demo.password }}
                </dd>
              </div>
            </dl>
            <a
              :href="t.sentrall.demo.url"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary"
            >
              {{ t.sentrall.demo.urlLabel }}
            </a>
          </div>
          <div class="md:col-span-5">
            <div class="overflow-hidden rounded-sm border border-hairline bg-canvas portrait-shadow">
              <img
                src="/images/sentrall_dashboard.png"
                alt="Sentrall dashboard"
                class="h-auto w-full"
                width="1600"
                height="1000"
              >
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
