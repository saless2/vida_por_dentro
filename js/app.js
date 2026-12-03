const FALLBACK = {
  posts: [
    {title:'O cansaço de tentar dar conta de tudo', date:'2026-12-01', category:'Vida mental', excerpt:'Talvez amadurecer também seja perceber que nem toda coisa precisa ser resolvida hoje.', image:''},
    {title:'Ser pai também é aprender a pedir pausa', date:'2026-11-24', category:'Paternidade', excerpt:'Entre a responsabilidade e o carinho existe uma pessoa tentando não desaparecer de si mesma.', image:''},
    {title:'As pequenas coisas que meu filho me ensina', date:'2026-11-16', category:'Paternidade', excerpt:'Algumas das melhores lições chegam sem explicação, no meio de uma brincadeira qualquer.', image:''}
  ]
};

async function loadPosts(){
  try { const r=await fetch('/data/posts.json'); if(!r.ok) throw new Error(); return await r.json(); }
  catch(e){ return FALLBACK; }
}
function formatDate(d){return new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short',year:'numeric'}).format(new Date(d)).replace('.','')}
function card(p){
  const bg=p.image?`style="background-image:url('${p.image.replaceAll("'","%27")}')"`:'';
  return `<article class="post"><div class="post-image" ${bg}></div><div class="post-body"><div class="post-meta"><span>${p.category||'Texto'}</span><span>${formatDate(p.date)}</span></div><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.excerpt||'')}</p><a class="read" href="/post.html?slug=${encodeURIComponent(p.slug||'')}">Continuar lendo →</a></div></article>`;
}
function escapeHtml(s=''){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]))}
(async()=>{
 const data=await loadPosts(); const posts=data.posts||[];
 document.querySelector('#postCount').textContent=`${posts.length} ${posts.length===1?'texto':'textos'}`;
 document.querySelector('#postGrid').innerHTML=posts.map(card).join('');
 if(!posts.length)document.querySelector('#emptyState').classList.remove('hidden');
 const tags=[...new Set(posts.map(p=>p.category).filter(Boolean))];
 document.querySelector('#tags').innerHTML=tags.map(t=>`<button class="tag" data-tag="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join('');
 document.querySelectorAll('.tag').forEach(b=>b.onclick=()=>{document.querySelectorAll('.post').forEach((el,i)=>{el.style.display=(posts[i].category===b.dataset.tag?'flex':'none')})});
 document.querySelector('#year').textContent=new Date().getFullYear();
})();
document.querySelector('#newsletterForm').addEventListener('submit',e=>{e.preventDefault(); alert('Cadastro demonstrativo. Conecte este formulário ao seu provedor de e-mail para ativá-lo.');});
