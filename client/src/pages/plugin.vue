<script setup lang="ts">
import Card from "../components/Card.vue";

console.log('plugin demo')
</script>

<template>
  <div class="test-container">
    <virtual-scroll :child-height="102" req-url="/api/data?num=" :req-limit="30">
      <template #list-item="article">
        <card
            :span="[17, 7]"
            :title="article.listItem.title"
            :reads="article.listItem.reads"
            :from="article.listItem.from"
            :publish-date="article.listItem.publishDate"
            :img-url="article.listItem.image"
        />
      </template>
    </virtual-scroll>
  </div>
</template>

<style scoped lang="scss">
</style>
