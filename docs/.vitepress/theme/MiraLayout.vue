<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import type { DefaultTheme as Theme } from 'vitepress'

const { page, theme } = useData<Theme.Config>()
const section = computed(() => {
  const path = '/' + page.value.relativePath.replace(/\.md$/, '')
  const sidebar = theme.value.sidebar
  if (!sidebar || Array.isArray(sidebar)) return
  const guides = sidebar['/guide/']
  if (Array.isArray(guides)) return guides.find(group => group.items?.some(item => item.link === path))?.text
})
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-before>
      <nav v-if="section" class="article-trail" aria-label="Breadcrumb">
        <a :href="withBase('/')">Documentation</a><span aria-hidden="true">/</span>{{ section }}
      </nav>
    </template>
  </DefaultTheme.Layout>
</template>
