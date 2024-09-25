<script setup lang="ts">
import {onMounted, reactive, toRefs, toValue} from "vue";

interface Article {
  id: number,
  title: string,
  reads: number,
  comments: number,
  from: string,
  publishDate: Date,
  content: string
}

const props = defineProps({
  id: String
})
const state = reactive<{
  data: Article
}>({
  data: {}
})
const { data: article } = toRefs(state)

function getArticleContent(id) {
  return new Promise<ReqResponse>(async (resolve, reject) => {
    const response = await fetch("/api/article", {
      method: "GET"
    })
    if(!response.ok) {
      reject('Network response was not ok ' + response.statusText)
    }
    const result = response.json()
    resolve(result)
  })
}

onMounted(async () => {
  const { data: articleData } = await getArticleContent(props.id)
  article.value = articleData
})
</script>

<template>
  <div class="article-container">
    <header class="article-header">
      <div class="article-header-title">
        <router-link class="back" to="/">
          <svg class="icon" aria-hidden="true">
            <use xlink:href="#icon-fenxiang"></use>
          </svg>
        </router-link>
        <div class="text">
          {{ article.title }}
        </div>
      </div>
      <div class="article-header-info">
        <div class="article-header-info--reads">
          <svg class="icon block" aria-hidden="true">
              <use xlink:href="#icon-read"></use>
          </svg>
          <span>{{ article.reads }}</span>
        </div>
        <div class="article-header-info--comments">
          <svg class="icon block" aria-hidden="true">
              <use xlink:href="#icon-comment-dots"></use>
          </svg>
          <span>{{ article.comments }}</span>
        </div>
        <div class="article-header-info--publishDate">
          <svg class="icon block" aria-hidden="true">
              <use xlink:href="#icon-publish"></use>
          </svg>
          <span>{{ article.publishDate }}</span>
        </div>
        <div class="article-header-info--from">
          <svg class="icon block" aria-hidden="true">
              <use xlink:href="#icon-ic_resources"></use>
          </svg>
          <span>{{ article.from }}</span>
        </div>
      </div>
    </header>
    <main class="article-content" v-html="article.content" />
  </div>
</template>

<style scoped lang="scss">
.article-container {
  margin: 10px 0;
  padding: 0 20px;
}

.article-header {
  &-title {
    overflow: hidden;
    > .text {
      margin-left: 40px;
      font: {
        size: 20px;
        weight: bold;
      }
    }
    > .back {
      float: left;
      line-height: 40px;
    }
  }
  &-info {
    margin: 8px 0;
    display: flex;
    > [class^='article-header-info--'] {
      flex: 1;
      display: flex;
      flex-flow: column;
      align-items: center;
      justify-content: space-around;
    }
  }
}
</style>
