import { createApp } from 'vue'
import App from './App.vue'

import VirtualScroll from "./components/VirtualScroll.vue";

import router from './router.ts'
import {  Row, Col, Image, Loading  } from 'vant'
import 'vant/lib/index.css'
import './assets/icon.css'

const app = createApp(App)
app.use(router)
app.use(Row)
app.use(Col)
app.use(Image)
app.use(Loading)
app.component('VirtualScroll', VirtualScroll)
app.mount('#app')
