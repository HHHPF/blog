/**
 * 文章详情页逻辑：加载 Markdown 并渲染
 */
(function () {
  'use strict';

  const articleContentEl = document.getElementById('articleContent');
  const pageTitleEl = document.getElementById('pageTitle');

  async function init() {
    // 从 URL 获取 slug
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');

    if (!slug) {
      showError('未指定文章标识（缺少 ?slug=xxx 参数）');
      return;
    }

    try {
      // 加载文章元数据
      const metaResp = await fetch('posts/index.json');
      if (!metaResp.ok) throw new Error('无法加载文章清单');
      const posts = await metaResp.json();
      const meta = posts.find(p => p.slug === slug);

      if (!meta) {
        showError(`未找到文章："${slug}"`);
        return;
      }

      // 设置页面标题
      document.title = `${meta.title} - 我的博客`;
      if (pageTitleEl) pageTitleEl.textContent = document.title;

      // 加载 Markdown 文件
      const filePath = meta.file || `${slug}.md`;
      const mdResp = await fetch(`posts/${filePath}`);
      if (!mdResp.ok) throw new Error(`无法加载文章文件：${filePath}`);
      const markdown = await mdResp.text();

      // 渲染
      renderArticle(meta, markdown);
    } catch (err) {
      showError(`❌ ${err.message}`);
    }
  }

  function renderArticle(meta, markdown) {
    // 配置 marked
    if (typeof marked !== 'undefined') {
      marked.setOptions({
        breaks: true,
        gfm: true,
      });

      // 配置 highlight.js
      if (typeof hljs !== 'undefined') {
        marked.setOptions({
          highlight: function (code, lang) {
            if (lang && hljs.getLanguage(lang)) {
              try {
                return hljs.highlight(code, { language: lang }).value;
              } catch (_) { /* fall through */ }
            }
            return code;
          },
        });
      }
    }

    const renderedHTML = typeof marked !== 'undefined'
      ? marked.parse(markdown)
      : `<pre>${escapeHTML(markdown)}</pre><p style="color:#ef4444">⚠ marked.js 未加载，显示原始 Markdown</p>`;

    const dateStr = formatDate(meta.date);
    const cat = meta.category || '未分类';

    articleContentEl.innerHTML = `
      <div class="article-header">
        <h1>${escapeHTML(meta.title)}</h1>
        <div class="post-meta">
          <span>📅 ${dateStr}</span>
          <span class="category-tag">${escapeHTML(cat)}</span>
        </div>
      </div>
      <div class="article-content">
        ${renderedHTML}
      </div>
    `;

    // 代码块高亮（对 pre > code 再做一次高亮以确保覆盖）
    if (typeof hljs !== 'undefined') {
      articleContentEl.querySelectorAll('pre code').forEach(block => {
        hljs.highlightElement(block);
      });
    }
  }

  function showError(msg) {
    articleContentEl.innerHTML = `<div class="error">${msg}</div>`;
  }

  function formatDate(dateStr) {
    const d = new Date(dateStr);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  init();
})();
