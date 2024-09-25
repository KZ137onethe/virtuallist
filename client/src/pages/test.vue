<script setup lang="ts">
import {onMounted, readonly, ref} from "vue";
import Card from "../components/Card.vue";

const data = ref<any[]>([])
const limit = readonly(10000)

onMounted(() => {
  fetch("/api/data?num=" + limit, {
    method: "GET"
  })
  .then(response => response.json())
  .then((res) => {
    const { data: articleData } = res
    data.value = articleData
  })
})
</script>

<template>
  <div>
    <template v-for="{id, title, reads, from, publishDate, image} in data" :key="id">
      <card :title="title" :reads="reads" :from="from" :publish-date="publishDate" :img-url="image"></card>
    </template>
  </div>
</template>

<style scoped lang="scss">

</style>
