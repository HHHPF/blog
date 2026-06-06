## 为什么写博客？

一直想有一个属于自己的空间来记录学习和思考。这个博客就是用纯静态 HTML、CSS 和 JavaScript 搭建的，没有使用任何框架。

### 技术选型

- **Markdown 渲染**：使用 [marked.js](https://marked.js.org/)，轻量快速
- **代码高亮**：使用 [highlight.js](https://highlightjs.org/)，支持 190+ 语言
- **部署**：纯静态文件，可部署到 GitHub Pages、Vercel 等平台

### 我会写些什么

1. 技术学习笔记
2. 项目开发经验
3. 读书与思考

> "The best time to plant a tree was 20 years ago. The second best time is now."

希望自己能坚持写下去 ✨

---

下面是一个简单的 JavaScript 示例：

```javascript
// 使用 marked.js 渲染 Markdown
function renderMarkdown(text) {
  marked.setOptions({
    breaks: true,
    gfm: true,
  });
  return marked.parse(text);
}

const md = '# Hello World';
const html = renderMarkdown(md);
console.log(html); // <h1>Hello World</h1>
```

感谢阅读！🎉
