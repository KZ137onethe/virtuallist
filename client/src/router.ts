import { createWebHashHistory, createRouter} from "vue-router"

const routes = [
  {
    path: '/',
    redirect: '/index'
  },
  {
    path: '/index',
    components: {
      default: () => import("./pages/page.vue"),
      plugin: () => import("./pages/plugin.vue")
    }
  },
  {
    path: '/article/:id(\\d+)',
    components: {
      default: () => import("./pages/article.vue"),
      plugin: () => import("./pages/article.vue")
    },
    props: { default: true, plugin: true }
  },
  {
    path: '/test',
    components: {
      default: () => import("./pages/test.vue"),
      plugin: () => import("./pages/test.vue")
    }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
