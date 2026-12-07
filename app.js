const $=s=>document.querySelector(s);
const real=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const wa=t=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
$('#flutua').href=wa('Olá! Vim pelo site da TopShoes.');

/* abertura: a câmera recua de um tênis até a parede inteira */
const cine=$('#cine'),cena=$('#cena'),astro=$('#astro'),ms=[...document.querySelectorAll('.momento')],dica=$('.dica');
function rolar(){
  const r=cine.getBoundingClientRect(),total=cine.offsetHeight-innerHeight;
  const p=Math.min(1,Math.max(0,-r.top/total));
  const e=1-Math.pow(1-p,2);
  const a=Math.min(1,p/.45);           // o tênis sai de cena na primeira parte
  astro.style.opacity=1-a;
  astro.style.translate=`0 ${-a*60}px`;astro.style.scale=1-a*.25;
  cena.style.opacity=Math.min(1,Math.max(0,(p-.15)/.4));
  cena.style.transform=`scale(${1.25-.25*e})`;
  ms.forEach((m,i)=>m.classList.toggle('on',i===0?p<.3:i===1?p>=.3&&p<.62:p>=.62));
  dica.style.opacity=p>.05?0:1;
}
addEventListener('scroll',rolar,{passive:true});addEventListener('resize',rolar);rolar();

/* parede */
let favs=JSON.parse(localStorage.getItem('ts-favs')||'[]'),cat='todos',atual=null,tam=null;
const salvar=()=>{localStorage.setItem('ts-favs',JSON.stringify(favs));$('#nFavs').textContent=favs.length};
const coracao='<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
function montar(){
  const q=$('#busca').value.trim().toLowerCase();
  const lista=PRODUTOS.filter(p=>(cat==='todos'||(cat==='favs'?favs.includes(p.id):p.cat===cat))&&(!q||p.nome.toLowerCase().includes(q)));
  $('#parede').innerHTML=lista.map((p,i)=>`<div class="cel" data-id="${p.id}" style="animation-delay:${i*30}ms"><img src="assets/p/${p.id}.webp" alt="${p.nome}" loading="lazy"><span class="tabua"></span><button class="cor${favs.includes(p.id)?' on':''}" data-fav="${p.id}" aria-label="Favoritar ${p.nome}">${coracao}</button><span class="etq">${real(p.preco)}</span></div>`).join('');
  $('#vazio').hidden=lista.length>0;
}
$('#parede').addEventListener('click',e=>{
  const f=e.target.closest('[data-fav]');
  if(f){const id=f.dataset.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];salvar();f.classList.toggle('on');return}
  const c=e.target.closest('.cel');if(c)abrir(c.dataset.id);
});
$('#cats').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;document.querySelectorAll('#cats button').forEach(x=>x.classList.toggle('on',x===b));montar()});
$('#busca').addEventListener('input',()=>{montar();if(scrollY<cine.offsetHeight-innerHeight)$('#loja').scrollIntoView()});
$('#verFavs').addEventListener('click',()=>{cat='favs';document.querySelectorAll('#cats button').forEach(x=>x.classList.toggle('on',x.dataset.c==='favs'));montar()});

/* ficha */
const nomesCat={casual:'Casual',social:'Social',esportivo:'Esportivo',botas:'Botas'};
const SITE='https://topshoes-omega.vercel.app';
function linkCompra(){const p=atual;$('#comprar').href=wa(`Olá! Quero comprar este tênis:\n*${p.nome}*\nFoto: ${SITE}/foto/${p.id}\nPreço: ${real(p.preco)}${tam?`\nTamanho: ${tam}`:''}\n\nAinda tem?`)}
function abrir(id){
  atual=PRODUTOS.find(p=>p.id===id);tam=null;const p=atual;
  $('#fFoto').src=`assets/p/${p.id}.webp`;$('#fFoto').alt=p.nome;
  $('#fCat').textContent=nomesCat[p.cat];$('#fNome').textContent=p.nome;
  $('#fPreco').textContent=real(p.preco);$('#fParc').textContent=`ou 6x de ${real(p.preco/6)} sem juros`;
  $('#fTam').textContent='escolha';
  $('#tams').innerHTML=p.tams.map(t=>`<button data-t="${t}">${t}</button>`).join('');
  $('#fFav').classList.toggle('on',favs.includes(p.id));$('#fFav').textContent=favs.includes(p.id)?'♥ Favorito':'♡ Favoritar';
  linkCompra();$('#ficha').classList.add('on');$('#ficha').setAttribute('aria-hidden','false');$('#fundoFicha').hidden=false;
}
function fechar(){$('#ficha').classList.remove('on');$('#ficha').setAttribute('aria-hidden','true');$('#fundoFicha').hidden=true}
$('#fechar').onclick=fechar;$('#fundoFicha').onclick=fechar;addEventListener('keydown',e=>e.key==='Escape'&&fechar());
$('#tams').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tam=b.dataset.t;$('#fTam').textContent=tam;document.querySelectorAll('#tams button').forEach(x=>x.classList.toggle('on',x===b));linkCompra()});
$('#comprar').addEventListener('click',e=>{if(!tam){e.preventDefault();$('#fTam').textContent='escolha o seu número';$('#tams').animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:250})}});
$('#fFav').onclick=()=>{const id=atual.id;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];salvar();abrir(id);montar()};
salvar();montar();
const pIni=new URLSearchParams(location.search).get('p');
if(pIni&&PRODUTOS.some(x=>x.id===pIni)){$('#loja').scrollIntoView();setTimeout(()=>abrir(pIni),400)}
