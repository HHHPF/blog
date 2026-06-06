/**
 * 首页逻辑：加载文章列表、分类筛选、分页
 */
(function () {
  'use strict';

  const POSTS_PER_PAGE = 5;

  let allPosts = [];
  let activeCategory = null;
  let currentPage = 1;

  const postListEl = document.getElementById('postList');
  const categoryListEl = document.getElementById('categoryList');

  // ===== 加载 =====
  async function init() {
    try {
      const resp = await fetch('posts/index.json');
      if (!resp.ok) throw new Error('无法加载文章列表');
      allPosts = await resp.json();
      allPosts.sort((a, b) => new Date(b.date) - new Date(a.date));
      renderCategories();
      renderPosts();
    } catch (err) {
      postListEl.innerHTML = `<div class="error">❌ ${err.message}<br><small>请确保 posts/index.json 文件存在</small></div>`;
    }
  }

  // ===== 渲染分类侧栏 =====
  function renderCategories() {
    const counts = {};
    allPosts.forEach(p => {
      const cat = p.category || '未分类';
      counts[cat] = (counts[cat] || 0) + 1;
    });

    const total = allPosts.length;
    let html = `<li class="${activeCategory === null ? 'active' : ''}" data-category="">全部 <span class="category-count">${total}</span></li>`;

    for (const [cat, count] of Object.entries(counts)) {
      const isActive = activeCategory === cat;
      html += `<li class="${isActive ? 'active' : ''}" data-category="${escapeHTML(cat)}">${escapeHTML(cat)} <span class="category-count">${count}</span></li>`;
    }

    categoryListEl.innerHTML = html;

    // 绑定点击事件
    categoryListEl.querySelectorAll('li').forEach(li => {
      li.addEventListener('click', () => {
        const cat = li.dataset.category;
        activeCategory = cat || null;
        currentPage = 1;
        renderCategories();
        renderPosts();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  // ===== 渲染文章列表 =====
  function renderPosts() {
    const filtered = activeCategory
      ? allPosts.filter(p => (p.category || '未分类') === activeCategory)
      : allPosts;

    if (filtered.length === 0) {
      postListEl.innerHTML = '<div class="empty">📭 该分类下暂无文章</div>';
      return;
    }

    const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE);
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * POSTS_PER_PAGE;
    const pagePosts = filtered.slice(start, start + POSTS_PER_PAGE);

    let html = '';
    pagePosts.forEach(post => {
      const dateStr = formatDate(post.date);
      const cat = post.category || '未分类';
      html += `
        <article class="post-card" onclick="location.href='post.html?slug=${encodeURIComponent(post.slug)}'">
          <h2><a href="post.html?slug=${encodeURIComponent(post.slug)}">${escapeHTML(post.title)}</a></h2>
          <div class="post-meta">
            <span>📅 ${dateStr}</span>
            <span class="category-tag">${escapeHTML(cat)}</span>
          </div>
          <p class="post-excerpt">${escapeHTML(post.excerpt || '')}</p>
        </article>`;
    });

    // 分页
    if (totalPages > 1) {
      html += `<div class="pagination">
        <button ${currentPage === 1 ? 'disabled' : ''} id="prevPage">← 上一页</button>
        <span class="page-info">${currentPage} / ${totalPages}</span>
        <button ${currentPage === totalPages ? 'disabled' : ''} id="nextPage">下一页 →</button>
      </div>`;
    }

    postListEl.innerHTML = html;

    // 绑定分页按钮
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    if (prevBtn) prevBtn.addEventListener('click', () => { currentPage--; renderPosts(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    if (nextBtn) nextBtn.addEventListener('click', () => { currentPage++; renderPosts(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  // ===== 工具函数 =====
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

  // 启动
  init();
})();
