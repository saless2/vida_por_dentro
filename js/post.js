
const slug = new URLSearchParams(location.search).get('slug');
const root = document.querySelector('#articleRoot');

const esc = s => (s || '').replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#039;'
}[c]));

async function loadArticle() {
  try {
    const response = await fetch('/data/posts.json');

    if (!response.ok) throw new Error('Erro ao carregar posts');

    const data = await response.json();

    const post = (data.posts || []).find(
      item => item.slug === slug && item.published === true
    );

    if (!post) throw new Error('Post não encontrado');

    document.title = post.title + ' — Vida por Dentro';

    root.innerHTML = `
      <article class="article">
        <a class="back" href="/">← Voltar aos textos</a>
        <div class="meta">
          ${esc(post.category)} ·
          ${new Intl.DateTimeFormat('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
          }).format(new Date(post.date))}
        </div>

        <h1>${esc(post.title)}</h1>
        <p class="excerpt">${esc(post.excerpt)}</p>

        ${post.image ? `<img class="article-cover" src="${esc(post.image)}" alt="">` : ''}

        <div class="article-body">${post.content || ''}</div>
      </article>
    `;
  } catch (error) {
    root.innerHTML = `
      <div class="article-error">
        Texto não encontrado.<br>
        <a href="/">Voltar para o início</a>
      </div>
    `;
  }
}

loadArticle();

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
