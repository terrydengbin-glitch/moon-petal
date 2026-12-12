# MOON PETAL 静态商城

双击 index.html 预览。部署时将网站文件连同 images 文件夹一起上传至静态网站根目录，无需安装程序或构建。

## 更换商品

将图片放进 images 文件夹。编辑 products.js，复制一个商品对象，商品间用英文逗号分隔，使用唯一的整数 id。用 UTF-8 保存并刷新浏览器。

- category 使用 0（培育钻裸石）、1（彩色宝石）或 2（成品珠宝）。每类保留至少一件，首件图片用作分类封面。首页精选取前六件。
- name 为名称，spec 为规格，price 为人民币数值。
- images 按顺序填写本地图片路径，例如 `["images/front.jpg","images/side.jpg"]`。第一张作为封面，推荐方图。详情点击大图可查看完整图片。
- youtube 填完整的 https://www.youtube.com/watch?v=视频ID 或 https://youtu.be/视频ID 链接。留空隐藏入口，填写后在新标签页打开。
- 仅填写自己维护的可信内容。首页主图为 images/hero.png，首页文案在 shop.js 的 home 函数中，页脚在 index.html。

## 发布前

当前图片由 AI 生成，商品信息和价格为示例。换成真实资料并更新页脚。收藏及购物袋仅存于当前浏览器，每款可选一次。询价清单供复制，不会发送给商家。请在页脚补充实际联系方式。无后台、订单或支付功能。
