const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const real=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const SITE='https://topshoes-omega.vercel.app';
const wa=t=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const TEMA=document.body.dataset.tema;
const COR={esporte:'#d4ff1e',urbano:'#1230e6',diaadia:'#2d8fe0',couro:'#f5ede1',roupas:'#7fb2dc',inicio:'#070707'};
const PAG={esporte:'esporte',urbano:'urbano',diaadia:'dia-a-dia',couro:'couro',roupas:'roupas'};
const reduzir=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* transição: a cor e a foto do destino cobrem a tela a partir do toque, troca a página e abre */
const CENA={
  esporte:['assets/p/e2.webp','Esporte','#0e0e0f',"'Barlow Condensed',sans-serif"],
  urbano:['assets/p/u1.webp','Urbano','#fff',"'Anton',sans-serif"],
  diaadia:['assets/p/d2.webp','Dia a dia','#fff',"'Outfit',sans-serif"],
  couro:['assets/p/c1.webp','Couro','#2b1810',"'Fraunces',serif"],
  roupas:['assets/p/t1.webp','Roupas','#0f2a4a',"'Plus Jakarta Sans',sans-serif"],
  inicio:['assets/logo-grande.webp','','#f4f2ee',"'Inter Tight',sans-serif"]};
const cortina=document.createElement('div');
cortina.innerHTML='<img alt=""><b></b>';
function cena(t){
  const c=CENA[t];cortina.style.setProperty('--cor',COR[t]);cortina.style.setProperty('--ct',c[2]);cortina.style.setProperty('--cf',c[3]);
  const im=cortina.querySelector('img');if(c[0]){im.src=c[0];im.hidden=false}else im.hidden=true;
  cortina.querySelector('b').textContent=c[1];cortina.dataset.t=t;
}
const veioDe=sessionStorage.getItem('ac-trans');sessionStorage.removeItem('ac-trans');
cena(TEMA);
if(veioDe){cortina.className='cortina sai';document.body.append(cortina);document.documentElement.classList.remove('chegando');
  /* espera as letras e a foto do topo (no máximo 350 ms) para não trocar a fonte na frente do cliente */
  const foto=document.querySelector('link[rel=preload][as=image]');
  const esperas=[document.fonts?document.fonts.ready:0];
  if(foto)esperas.push(new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=foto.href}));
  Promise.race([Promise.all(esperas),new Promise(r=>setTimeout(r,350))]).then(()=>requestAnimationFrame(()=>cortina.classList.add('abre-tela')));}
else{cortina.className='cortina';document.body.append(cortina);}
addEventListener('pageshow',e=>{if(e.persisted)cortina.className='cortina'});
document.addEventListener('click',e=>{
  const a=e.target.closest('a[data-ir]');
  if(!a||e.metaKey||e.ctrlKey)return;
  e.preventDefault();
  const r=a.getBoundingClientRect();
  cena(a.dataset.ir);cortina.className='cortina';
  cortina.style.setProperty('--x',(r.left+r.width/2)+'px');
  cortina.style.setProperty('--y',(r.top+r.height/2)+'px');
  sessionStorage.setItem('ac-trans',COR[a.dataset.ir]||'#000');
  requestAnimationFrame(()=>cortina.classList.add('cobre'));
  setTimeout(()=>{location.href=a.href},reduzir?120:430);
});
/* apresentação de entrada: uma vez por sessão; toque para pular */
const intro=$('#intro');
if(intro){
  if(sessionStorage.getItem('ac-intro')||reduzir||veioDe)intro.classList.add('pula');
  else{sessionStorage.setItem('ac-intro','1');document.documentElement.style.overflow='hidden';
    const sai=()=>{intro.classList.add('vai');document.documentElement.style.overflow='';setTimeout(()=>intro.classList.add('pula'),850)};
    const t=setTimeout(sai,2300);intro.addEventListener('click',()=>{clearTimeout(t);sai()},{once:true});}
}
/* pré-carrega páginas, fotos do topo e imagens da transição quando o site fica livre */
const HEROI={esporte:['assets/ac/hero-esporte.webp'],urbano:['assets/ac/hero-urbano.webp'],diaadia:['assets/ac/hero-diaadia.webp'],couro:['assets/ac/hero-couro.webp','assets/ac/couro-linho.webp'],roupas:['assets/ac/jeans-1.webp','assets/ac/jeans-2.webp','assets/ac/jeans-3.webp']};
addEventListener('load',()=>{(window.requestIdleCallback||(f=>setTimeout(f,600)))(()=>{
  Object.values(CENA).forEach(c=>{if(c[0])new Image().src=c[0]});
  Object.keys(PAG).filter(t=>t!==TEMA).forEach(t=>{const l=document.createElement('link');l.rel='prefetch';l.href=PAG[t];document.head.append(l);HEROI[t].forEach(u=>new Image().src=u)});
})});
/* pré-carrega a página do tipo quando o dedo/mouse chega perto */
document.addEventListener('pointerover',e=>{
  const a=e.target.closest('a[data-ir]');
  if(a&&!a.dataset.pre){a.dataset.pre='1';const l=document.createElement('link');l.rel='prefetch';l.href=a.href;document.head.append(l)}
});

const zap=$('#flutua');if(zap)zap.href=wa('Olá! Vim pelo site da Carlos Silva Variedades.');

/* início: ?p=ID (link do WhatsApp) leva à página do tipo */
if(TEMA==='inicio'){
  const id=new URLSearchParams(location.search).get('p');
  const p=PRODUTOS.find(x=>x.id===id);
  if(p)location.replace(`${PAG[p.cat]}?p=${id}`);
}

/* vitrine do tipo */
let favs=JSON.parse(localStorage.getItem('ac-favs')||'[]'),num=null,atual=null,tam=null;
function salvar(){localStorage.setItem('ac-favs',JSON.stringify(favs));const n=$('#nFavs');if(n)n.textContent=favs.length}
const coracao='<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
function montar(){
  const g=$('#grade');if(!g)return;
  if(!PRODUTOS.some(p=>p.cat===TEMA)){
    const tipo=document.title.split('·')[0].trim();
    g.outerHTML=`<div class="breve"><h3>Chegando em breve</h3><p>Estamos preparando esta seção. Quer saber o que já tem na loja? Fale com a gente no WhatsApp.</p><a class="cta" href="${wa('Olá! Quero saber o que chegou de '+tipo+'.')}" target="_blank" rel="noopener">Perguntar no WhatsApp</a></div>`;
    const n=$('.numeros');if(n)n.hidden=true;
    return;
  }
  const lista=PRODUTOS.filter(p=>p.cat===TEMA&&!p.combina&&(!num||p.tams.includes(num)));
  g.innerHTML=lista.map((p,i)=>`<article class="card" data-id="${p.id}"><button class="cor${favs.includes(p.id)?' on':''}" data-fav="${p.id}" aria-label="Favoritar ${p.nome}">${coracao}</button><div class="img"><img src="assets/p/${p.id}.webp" alt="${p.nome}" loading="${i<4?'eager':'lazy'}"></div><div class="info"><h3>${p.nome}</h3><strong>${real(p.preco)}</strong></div></article>`).join('')||'<p class="vazio">Nenhum modelo neste número por enquanto.</p>';
}
const grade=$('#grade');
if(grade)grade.addEventListener('click',e=>{
  const f=e.target.closest('[data-fav]');
  if(f){const id=f.dataset.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];salvar();f.classList.toggle('on');return}
  const c=e.target.closest('.card');if(c)abrir(c.dataset.id);
});
const comb=$('#combina');
if(comb){comb.innerHTML=PRODUTOS.filter(p=>p.cat===TEMA&&p.combina).map(p=>`<article class="card" data-id="${p.id}"><div class="img"><img src="assets/p/${p.id}.webp" alt="${p.nome}" loading="lazy"></div><div class="info"><h3>${p.nome}</h3><strong>${real(p.preco)}</strong></div></article>`).join('');
  comb.addEventListener('click',e=>{const c=e.target.closest('.card');if(c)abrir(c.dataset.id)})}
const nums=$('.numeros');
if(nums)nums.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const v=b.textContent,n=isNaN(+v)?v:+v;num=num===n?null:n;
  $$('.numeros button').forEach(x=>x.classList.toggle('on',String(x.textContent)===String(num)));montar();
});

/* ficha e pedido pelo WhatsApp */
function link(){const p=atual;$('#comprar').href=wa(`Olá! Quero comprar ${TEMA==='roupas'?'esta peça':'este calçado'}:\n*${p.nome}*\nFoto: ${SITE}/foto/${p.id}\nPreço: ${real(p.preco)}${tam?`\nTamanho: ${tam}`:''}\n\nAinda tem?`)}
function abrir(id){
  atual=PRODUTOS.find(p=>p.id===id);if(!atual)return;
  const p=atual;tam=num&&p.tams.includes(num)?num:null;
  $('#fFoto').src=`assets/p/${p.id}.webp`;$('#fFoto').alt=p.nome;$('#fNome').textContent=p.nome;
  $('#fPreco').textContent=real(p.preco);$('#fParc').textContent=`ou 6x de ${real(p.preco/6)} sem juros`;
  $('#fTam').textContent=tam||'escolha';
  $('#tams').innerHTML=p.tams.map(t=>`<button class="${t===tam?'on':''}">${t}</button>`).join('');
  link();$('#ficha').classList.add('on');$('#fundoFicha').hidden=false;
}
function fechar(){const f=$('#ficha');if(f)f.classList.remove('on');const b=$('#fundoFicha');if(b)b.hidden=true}
if($('#ficha')){
  $('#fechar').addEventListener('click',fechar);$('#fundoFicha').addEventListener('click',fechar);
  addEventListener('keydown',e=>{if(e.key==='Escape')fechar()});
  $('#tams').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tam=isNaN(+b.textContent)?b.textContent:+b.textContent;$('#fTam').textContent=tam;$$('#tams button').forEach(x=>x.classList.toggle('on',x===b));link()});
  $('#comprar').addEventListener('click',e=>{if(!tam){e.preventDefault();$('#fTam').textContent=(TEMA==='roupas'?'escolha o seu tamanho':'escolha o seu número');$('#tams').animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:250})}});
}
salvar();montar();

/* sacola (carrinho) */
let sacola=JSON.parse(localStorage.getItem('ac-sacola')||'[]').filter(i=>PRODUTOS.some(p=>p.id===i.id));
function guardar(){localStorage.setItem('ac-sacola',JSON.stringify(sacola));const n=$('#nSacola');if(n)n.textContent=sacola.reduce((a,i)=>a+i.q,0);desenhar()}
function desenhar(){
  const box=$('#scItens');if(!box)return;let tot=0;
  box.innerHTML=sacola.map((i,k)=>{const p=PRODUTOS.find(x=>x.id===i.id);tot+=p.preco*i.q;
    return `<div class="sc-item"><div class="im"><img src="assets/p/${p.id}.webp" alt=""></div><div><b>${p.nome}</b><small>Tamanho ${i.tam} · ${real(p.preco)}</small><div class="sc-qtd"><button data-k="${k}" data-d="-1" aria-label="Menos">−</button><span>${i.q}</span><button data-k="${k}" data-d="1" aria-label="Mais">+</button></div></div><button class="tirar" data-tirar="${k}">Remover</button></div>`}).join('')||'<p class="sc-vazia">Sua sacola está vazia.<br>Escolha um produto e toque em "Adicionar à sacola".</p>';
  $('#scTotal').textContent=real(tot);
  const f=$('#finalizar');f.setAttribute('aria-disabled',sacola.length?'false':'true');
  const linhas=sacola.map((i,k)=>{const p=PRODUTOS.find(x=>x.id===i.id);return `${k+1}. *${p.nome}*\nFoto: ${SITE}/foto/${p.id}\nTamanho: ${i.tam} · Qtd: ${i.q} · ${real(p.preco*i.q)}`}).join('\n\n');
  f.href=wa(`Olá! Quero fazer este pedido:\n\n${linhas}\n\n*Total: ${real(tot)}*\n\nAinda tem?`);
}
function abrirSacola(){fechar();$('#sacola').classList.add('on');$('#fundoSacola').hidden=false}
function fecharSacola(){$('#sacola').classList.remove('on');$('#fundoSacola').hidden=true}
if($('#sacola')){
  $('#abrirSacola').addEventListener('click',abrirSacola);$('#fecharSacola').addEventListener('click',fecharSacola);$('#fundoSacola').addEventListener('click',fecharSacola);
  addEventListener('keydown',e=>{if(e.key==='Escape')fecharSacola()});
  $('#scItens').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.tirar!=null)sacola.splice(+b.dataset.tirar,1);
    else{const i=sacola[+b.dataset.k];i.q=Math.max(1,i.q+(+b.dataset.d))}
    guardar()});
  $('#finalizar').addEventListener('click',()=>{setTimeout(()=>{sacola=[];guardar();fecharSacola()},400)});
}
const add=$('#addSacola');
if(add)add.addEventListener('click',()=>{
  if(!tam){$('#fTam').textContent=(TEMA==='roupas'?'escolha o seu tamanho':'escolha o seu número');$('#tams').animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:250});return}
  const j=sacola.find(i=>i.id===atual.id&&i.tam===tam);if(j)j.q++;else sacola.push({id:atual.id,tam,q:1});
  guardar();const n=$('#nSacola');n.classList.remove('pulo');void n.offsetWidth;n.classList.add('pulo');
  add.textContent='Adicionado ✓';setTimeout(()=>{add.textContent='Adicionar à sacola';abrirSacola()},600);
});
guardar();
/* início: mais procurados levam à página do tipo, já com a ficha aberta */
const dest=$('#destaques');
if(dest){
  const TAG={esporte:['Esporte','#d4ff1e','#0e0e0f'],urbano:['Urbano','#1230e6','#fff'],diaadia:['Dia a dia','#f2b51d','#0f3b34'],couro:['Couro','#2b1810','#f5ede1'],roupas:['Roupas','#0f2a4a','#fff']};
  dest.innerHTML=['esporte','urbano','diaadia','couro','roupas'].flatMap(c=>PRODUTOS.filter(p=>p.cat==c).slice(0,2)).map(p=>{const t=TAG[p.cat];return `<a class="card" data-ir="${p.cat}" href="${PAG[p.cat]}?p=${p.id}"><span class="tag" style="--tc:${t[1]};--tt:${t[2]}">${t[0]}</span><div class="img"><img src="assets/p/${p.id}.webp" alt="${p.nome}" loading="lazy"></div><div class="info"><h3>${p.nome}</h3><strong>${real(p.preco)}</strong></div></a>`}).join('');
}
const pIni=new URLSearchParams(location.search).get('p');
if(pIni&&TEMA!=='inicio')setTimeout(()=>abrir(pIni),500);
