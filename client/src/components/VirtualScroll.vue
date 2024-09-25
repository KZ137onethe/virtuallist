<script setup lang="ts">
import {computed, nextTick, onActivated, onMounted, reactive, ref, toRefs, toValue} from "vue";
import { throttle } from "lodash-es"

const props = defineProps({
  reqLimit: {
    type: Number,
    default: 20,
    validator(value: number): boolean {
      return Number.isInteger(value) && value > 0
    }
  },
  reqUrl: {
    type: String,
    required: true,
  },
  childHeight: {
    type: Number,
    required: true
  }
})

const state = reactive({
  data: [] as any[],
  url: props.reqUrl,
  limit: props.reqLimit,
  reqStatus: true,
})
const container = reactive<{
  element: HTMLDivElement | undefined
  offsetHeight: number
  childrenOffsetHeight: number
  currentScrollTop: number
}>({
  element: undefined,
  offsetHeight: 0,
  childrenOffsetHeight: props.childHeight,
  currentScrollTop: 0 // 记录当前页面滚动的高度
})
const { element, offsetHeight, childrenOffsetHeight } = toRefs(container)
// 页面能容纳的article数量
const contentSize = ref<number>(0)
// 页面看到的article元素起始和末尾索引
const pageElStartIndex = ref<number>(0)
// const pageElEndIndex = computed(() => {
//   const startIndex = toValue(pageElStartIndex)
//   const pageLen = toValue(contentSize)
//   return Math.min(startIndex + pageLen!, state.data.length - 1)
// })
// 定义缓冲索引
const pageBufferIndex = (startIndex: number, contentSize: number) => ({
  start: Math.max(0, startIndex - contentSize) ,
  end: Math.min(startIndex + contentSize * 2, state.data.length - 1)
})
// 定义一个当前页面显示的数组列表元素（有缓冲区）
const showDataList = computed(() => {
  const { start, end } = pageBufferIndex(toValue(pageElStartIndex), toValue(contentSize))
  return state.data.slice(start, end)
})
// 定义空白填充的高度
const fillBlank = computed(() => {
  const { start, end } = pageBufferIndex(toValue(pageElStartIndex), toValue(contentSize))
  return {
    top:  start * toValue(childrenOffsetHeight) + 'px',
    bottom: (state.data.length - 1 - end) * toValue(childrenOffsetHeight) + 'px'
  }
})

function getData(url: string, num: number) {
  return new Promise<ReqResponse>( async (resolve, reject) => {
    state.reqStatus = true
    const response = await fetch(url + num, {
      method: 'GET',
    })
    state.reqStatus = false
    if(!response.ok) {
      reject('Network response was not ok ' + response.statusText)
    }
    const result = response.json()
    resolve(result)
  })
}

const getContentSize = () => {
  contentSize.value = ~~(toValue(offsetHeight) / toValue(childrenOffsetHeight)) + 2
}

// 处理滚动，这里没有使用requestAnimationFrame()，因为他并不会节流，但他可以实现节流，你可以去查下MDN
const handleScroll = throttle(async () => {
  // console.log("scroll active!")
  await handleScrollWay()
}, 100, {
  leading: true
})

// 处理滚动的具体行为
async function handleScrollWay() {
  container.currentScrollTop = toValue(element)!.scrollTop
  const currentIndex = ~~(toValue(element)!.scrollTop / toValue(childrenOffsetHeight))
  if(toValue(pageElStartIndex) === currentIndex) return
  pageElStartIndex.value = currentIndex
  // 滑动到页面底部追加请求数据
  if(pageElStartIndex.value + contentSize.value! > state.data.length - 1 && !state.reqStatus) {
    console.log('滑动到页面底部了~')
    let { data: newDataList } = await getData(state.url, state.limit)
    if(newDataList && Array.isArray(newDataList) && newDataList.length > 0) {
      state.data = [ ...state.data, ...newDataList ]
    } else {
      console.log('数据已加载完毕！')
    }
  }
}

// keep-alive 组件的生命周期钩子
onActivated(() => {
  nextTick(() => {
    // 回到该页面时，返回上次浏览的位置
    toValue(element)!.scrollTop = container.currentScrollTop
  })
})

window.onresize = getContentSize

onMounted( async () => {
  const { data: dataList } = await getData(state.url, state.limit)
  state.data = dataList
  await nextTick(() => {
    offsetHeight.value = <number>toValue(element)!.offsetHeight
    getContentSize()
  })
})
</script>

<template>
  <div ref="element" class="article-container" @scroll.passive="handleScroll">
    <div :class="['article-list-content', 'article-list-content--fill-blank']">
      <template v-for="({id, title, reads, from, publishDate, image}) in showDataList" :key="id">
        <router-link class="jump-article-link" :to="'/article/' + id">
          <slot name="list-item" :listItem="{id, title, reads, from, publishDate, image}"></slot>
        </router-link>
      </template>
    </div>
    <div v-if="state.reqStatus">
      <van-loading class="article-loading" type="spinner" color="#1989fa" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.article-container {
  width: 100vw;
  height: 100vh;
  overflow-y: auto;
  .article-list-content {
    height: inherit;
    &--fill-blank {
      padding: {
        top: v-bind('fillBlank.top');
        bottom: v-bind('fillBlank.bottom');
      }
    }
  }
}

.article-loading {
  width: 100%;
  height: 80px;
  line-height: 80px;
  text-align: center;
}

// 取消链接的默认样式
.jump-article-link {
  text-decoration: none;
  outline: none;
  color: #000;
}
</style>
