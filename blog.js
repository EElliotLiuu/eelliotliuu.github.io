const esc = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));
const url = (view, name) => `/?view=${encodeURIComponent(view)}&name=${encodeURIComponent(name)}`;
const main = document.querySelector('main');
const params = new URLSearchParams(location.search);
const view = params.get('view') || 'home';
const name = params.get('name') || '';
let categories = [];
let records = [];
const previousCategories = {
  '技术笔记': '学习', '阅读札记': '学习', '生活随笔': '生活', '途中见闻': '旅行'
};

document.querySelector('#year').textContent = new Date().getFullYear();

const categoryNav = selected => `<nav class="categories" aria-label="记录分类">
  <a href="/"${selected === '' ? ' aria-current="page"' : ''}>全部</a>
  ${categories.map(category => `<a href="${url('category', category)}"${selected === category ? ' aria-current="page"' : ''}>${esc(category)}</a>`).join('')}
</nav>`;

const card = post => `<article class="post">
  <div class="post-heading">
    <h2><a href="${url('post', post.id)}">${esc(post.title)}</a></h2>
    <time datetime="${esc(post.date)}">${esc(post.date)}</time>
  </div>
  ${post.lead ? `<p class="summary">${esc(post.lead)}</p>` : ''}
</article>`;

function renderList(list, selected = '', title = '') {
  document.title = `${title || '未定稿'} · ${title ? '未定稿' : '个人博客'}`;
  main.innerHTML = categoryNav(selected) + `
    <section class="records" aria-labelledby="list-title">
      <h1 id="list-title" class="${title && !selected ? 'archive-title' : 'sr-only'}">${esc(title || '全部记录')}</h1>
      ${list.length ? list.map(card).join('') : '<p class="empty">这里还没有记录，慢慢写。</p>'}
      ${list.some(post => post.sample) ? '<p class="sample-note">部分内容为示例记录。</p>' : ''}
    </section>`;
}

function renderMissing(title, description) {
  document.title = `${title} · 未定稿`;
  main.innerHTML = `<section class="page">
    <h1>${esc(title)}</h1><p>${esc(description)}</p>
    <a class="text-link" href="/">返回全部记录</a>
  </section>`;
}

function renderPost(post) {
  document.title = `${post.title} · 未定稿`;
  document.querySelector('meta[name="description"]').content = post.lead || post.title;
  main.innerHTML = `<article class="article">
    <a class="back" href="/">返回全部记录</a>
    <h1>${esc(post.title)}</h1>
    <div class="meta">
      <time datetime="${esc(post.date)}">${esc(post.date)}</time>
      <a href="${url('category', post.category)}">${esc(post.category)}</a>
    </div>
    ${post.lead ? `<p class="lead">${esc(post.lead)}</p>` : ''}
    <div class="body">${post.html || ''}</div>
    ${post.sample ? '<p class="sample-note">这是一篇示例记录。</p>' : ''}
  </article>`;
}

function render() {
  if (view === 'post') {
    const post = records.find(record => record.id === name);
    if (post) renderPost(post);
    else renderMissing('没有找到这篇记录', '可以回到首页看看其他记录。');
  } else if (view === 'about') {
    document.title = '关于 · 未定稿';
    document.querySelector('[data-nav="about"]').setAttribute('aria-current', 'page');
    main.innerHTML = `<section class="page about">
      <h1>关于未定稿</h1>
      <p>这里用来收放自己的笔记、随笔和感想。</p>
      <p>关于学习、生活、美食和旅行，写下当时的发现，也留给以后回看、整理和补充。</p>
      <p>想法会变化，记录可以续写。</p>
      <a class="text-link" href="/">返回全部记录</a>
    </section>`;
  } else if (view === 'category') {
    const category = previousCategories[name] || name;
    if (categories.includes(category)) {
      renderList(records.filter(record => record.category === category), category, category);
    } else {
      renderMissing('没有找到这个分类', '可以从首页选择学习、生活、美食或旅行。');
    }
  } else if (view === 'tag' || view === 'series-detail') {
    // 保留旧记录链接的可用性，首页不再展示标签和系列入口。
    const list = records.filter(record => view === 'tag'
      ? (record.tags || []).includes(name) : record.series === name);
    renderList(list, '', name || '相关记录');
  } else if (['home', 'categories', 'tags', 'series'].includes(view)) {
    renderList(records);
  } else {
    renderMissing('页面未找到', '可以从首页继续浏览记录。');
  }
}

async function loadRecords() {
  try {
    // GitHub Pages 在发布时从 _posts 自动生成索引，写文章无需改动此文件。
    const response = await fetch('/posts.json');
    if (!response.ok) throw new Error(`读取记录失败：${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.categories) || !Array.isArray(data.posts)) {
      throw new Error('记录索引格式无效');
    }
    categories = data.categories;
    records = [...data.posts].sort((a, b) => b.date.localeCompare(a.date));
    render();
  } catch (error) {
    renderMissing('暂时无法读取记录', '请稍后刷新页面重试。');
    console.error(error);
  } finally {
    main.removeAttribute('aria-busy');
  }
}

loadRecords();
