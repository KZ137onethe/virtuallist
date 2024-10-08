<script setup lang="ts">
import {onMounted, ref} from "vue";
import Card from "../components/Card.vue";
import { runMemoryMeasurements } from "../utils";

const data = ref<any[]>([])
const limit = 10000

onMounted(() => {
  fetch("/api/data?num=" + limit, {
    method: "GET"
  })
  .then(response => response.json())
  .then((res) => {
    const { data: articleData } = res
    data.value = articleData
    runMemoryMeasurements(data.value)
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
