<script setup lang="ts">
defineProps({
  span: {
    type: Array,
    default: [16, 8]
  },
  title: String,
  reads: Number,
  from: String,
  publishDate: String,
  imgUrl: String
})
</script>

<template>
  <van-row justify="space-around" align="center" class="card-container">
    <van-col :span="span[0]">
      <slot name="left">
        <div class="card-title">{{title}}</div>
        <div class="card-footer">
          <div class="card-footer-right">{{publishDate}}</div>
          <div class="card-footer-left">
            <span class="card-footer--reads">
              <svg class="icon" aria-hidden="true">
                <use xlink:href="#icon-read"></use>
              </svg>
              <span style="margin-left: 3px">{{reads}}</span>
            </span>
            <span class="card-footer--from">{{from}}</span>
          </div>
        </div>
      </slot>
    </van-col>
    <van-col :span="span[1]" >
      <slot name="right">
        <div class="card-extra">
          <van-image
              width="100"
              height="80"
              fit="cover"
              :src="imgUrl"
          />
        </div>
      </slot>
    </van-col>
  </van-row>
</template>

<style scoped lang="scss">
.card-container {
  width: 100%;
  padding: 8px 10px;
  box-sizing: border-box;
  border-bottom: 2px solid #eee;
}

.card-title {
  font: {
    weight: 700;
    size: 18px;
  }
}

.card-footer {
  margin-top: 10px;
  font-size: 14px;
  &--reads {
    margin-right: 5px;
  }
  &-left {
    margin-right: 100px;
  }
  &-right {
    font-size: 12px;
    float: right;
  }
}

.card-extra {
  text-align: center;
}
</style>
