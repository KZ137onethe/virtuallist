<script setup lang="ts">
// 怎么只在 /home 页面进行缓存呢？
const keepComponentName = ['page', 'plugin']

</script>

<template>
  <div class="app-view">
    <router-view name="default" v-slot="{ Component }">
      <keep-alive :include="keepComponentName">
        <component :is="Component"></component>
      </keep-alive>
    </router-view>
  </div>
</template>

<style scoped>
</style>
