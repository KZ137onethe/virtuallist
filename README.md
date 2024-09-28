# 长列表虚拟滚动

### 介绍

参考视频：[Vue 移动端企业级实战 - 长列表虚拟滚动高阶插件封装](https://www.bilibili.com/video/BV1ab4y127Hp/?spm_id_from=333.1007.top_right_bar_window_custom_collection.content.click&vd_source=1c6268f99220acd2592c93a3a87cbe31)
可以1.5倍速看

> * 视频是用Vue2实现的，我这部分使用的是Vue3；
> * 字体图标使用的是[阿里巴巴矢量图标库](https://www.iconfont.cn/?spm=a313x.home_index.i3.d4d0a486a.17833a8115eVeE)的 资源管理-项目-在线链接服务（Symbol）

1. 前端

   场景：当渲染一个长列表是相对平常场景是很花时间的，原因在于DOM渲染的时间要远大于JS引擎执行的时间。

   正常渲染10000条数据花费时间图,**由于 Vue 是响应式框架，Scripting包含耗时的DOM操作（包含了渲染DOM的时间）**：

   <img src="assets/list_render.png" alt="image-20240928185931355" style="zoom: 50%;" />

   使用虚拟列表渲染10000条数据花费时间图：

   <img src="assets/virtual_list_render.png" alt="virtual_list_render" />

   具体介绍可以参考：[「前端进阶」高性能渲染十万条数据(虚拟列表)](https://juejin.cn/post/6844903982742110216?searchId=202409252228230A0EF4E31D9CB8BB5E6C)

   功能点：

   * 截取列表的一部分在可视区域显示（只渲染这部分），两端空白占位来填充

   <img src="assets/long_list-virtual_scroll.png" alt="长列表虚拟滚动"  />

   * 点击单条列表数据的详情之后返回列表数据页面，回到原先浏览的位置（记录位置）
2. 后端

   后端用的node.js，很简单，数据是通过@faker-js/faker来模拟的（主要生成的是英文）

### 扩展点

- [ ] 横屏长列表虚拟滚动
- [ ] 微信小程序/React/flutter长列表虚拟滚动
- [ ] 不等高长列表虚拟滚动 这块我打算弄
- [ ] 长表格虚拟滚动
- [ ] 浮动模型实现虚拟滚动
- [ ] 瀑布流虚拟滚动
