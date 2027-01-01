<script setup lang="ts">
import { getVideoThumbnail, getVideoUrl } from '~/utils/video'
import type { Video } from '~/utils/video'

withDefaults(defineProps<{
  video: Video
  loading?: 'lazy' | 'eager'
}>(), {
  loading: 'lazy'
})

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC'
  })
}

function isExternal(to: string) {
  return /^https?:\/\//.test(to)
}
</script>

<template>
  <UPageCard
    :title="video.title"
    :to="getVideoUrl(video)"
    target="_blank"
    lang="fr"
    class="group"
    :ui="{
      root: 'overflow-hidden',
      container: 'p-0 sm:p-0',
      wrapper: 'items-stretch',
      header: 'mb-0',
      body: 'p-4 sm:p-5 pb-0',
      footer: 'p-4 sm:p-5 pt-3'
    }"
  >
    <template #header>
      <div class="relative aspect-video overflow-hidden bg-black">
        <NuxtImg
          :src="getVideoThumbnail(video)"
          alt=""
          width="640"
          height="360"
          :loading="loading"
          class="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div class="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/20">
          <span class="grid size-12 place-items-center rounded-full bg-primary text-inverted opacity-90 shadow-lg">
            <UIcon
              name="i-lucide-play"
              class="size-6"
            />
          </span>
        </div>
        <UBadge
          :label="video.duration"
          icon="i-lucide-clock"
          color="neutral"
          variant="solid"
          size="sm"
          class="absolute bottom-2 right-2"
        />
      </div>
    </template>

    <template #body>
      <p class="flex items-center gap-1.5 text-sm text-muted">
        <UIcon
          name="i-lucide-calendar"
          class="size-3.5"
        />
        <time :datetime="video.date">{{ formatDate(video.date) }}</time>
      </p>
      <h3
        lang="fr"
        class="mt-1 text-base font-semibold text-pretty text-highlighted"
      >
        {{ video.title }}
      </h3>
      <p class="mt-2 text-[15px] text-pretty text-muted">
        {{ video.description }}
      </p>
    </template>

    <template #footer>
      <div
        v-if="video.topics?.length"
        class="flex flex-wrap gap-1.5"
      >
        <UBadge
          v-for="topic in video.topics"
          :key="topic"
          :label="topic"
          color="neutral"
          variant="subtle"
          size="sm"
        />
      </div>
      <div
        v-if="video.links?.length"
        class="mt-3 flex flex-wrap gap-x-4 gap-y-1"
      >
        <ULink
          v-for="link in video.links"
          :key="link.to"
          :to="link.to"
          :target="isExternal(link.to) ? '_blank' : undefined"
          raw
          class="relative z-10 inline-flex items-center gap-1 text-sm text-primary hover:underline"
        >
          {{ link.label }}
          <UIcon
            :name="isExternal(link.to) ? 'i-lucide-external-link' : 'i-lucide-arrow-right'"
            class="size-3.5"
          />
        </ULink>
      </div>
    </template>
  </UPageCard>
</template>
