// Número do WhatsApp da loja (55 + DDD + número). PROVISÓRIO.
const WHATSAPP = "5587991704414";
// Produtos por tipo (cat: esporte | urbano | diaadia | couro | roupas). Nomes e preços provisórios.
// Para trocar um calçado: ponha a foto recortada (fundo transparente) em assets/p/ID.webp e ajuste aqui.
const N = [37,38,39,40,41,42,43,44];
const PRODUTOS = [
  {id:"e1", nome:"Tênis Corrida Branco",  preco:199.90, cat:"esporte", tams:N},
  {id:"e2", nome:"Tênis Treino Laranja",  preco:219.90, cat:"esporte", tams:N},
  {id:"e3", nome:"Tênis Corrida Preto",   preco:199.90, cat:"esporte", tams:N},
  {id:"e4", nome:"Tênis Casual Azul",     preco:179.90, cat:"esporte", tams:N},
  {id:"u1", nome:"Tênis Listras",         preco:199.90, cat:"urbano",  tams:N},
  {id:"u2", nome:"Tênis Esportivo Preto", preco:229.90, cat:"urbano",  tams:N},
  {id:"u3", nome:"Tênis Casual Caramelo", preco:219.90, cat:"urbano",  tams:N},
  {id:"u4", nome:"Tênis Urbano Gelo",     preco:249.90, cat:"urbano",  tams:N},
  {id:"d1", nome:"Tênis Casual Branco",   preco:199.90, cat:"diaadia", tams:N},
  {id:"d2", nome:"Chinelo Conforto",      preco:79.90,  cat:"diaadia", tams:N},
  {id:"d3", nome:"Sapato Casual Marrom",  preco:249.90, cat:"diaadia", tams:N},
  {id:"d4", nome:"Tênis Slip On Linho",   preco:169.90, cat:"diaadia", tams:N},
  {id:"c1", nome:"Mocassim de Couro",     preco:199.90, cat:"couro",   tams:N},
  {id:"c2", nome:"Tênis de Couro Off-White", preco:279.90, cat:"couro", tams:N},
  {id:"c3", nome:"Bota Chukka Camurça",   preco:349.90, cat:"couro",   tams:N},
  {id:"j1", nome:"Jeans Relaxed Estonado",  preco:139.90, cat:"roupas", tams:[36,38,40,42,44,46,48]},
  {id:"j2", nome:"Jeans Reto Índigo",       preco:129.90, cat:"roupas", tams:[36,38,40,42,44,46,48]},
  {id:"j3", nome:"Jeans Comfort Azul Médio",preco:119.90, cat:"roupas", tams:[36,38,40,42,44,46,48]},
  {id:"j4", nome:"Jeans Slim Preto Lavado", preco:99.90,  cat:"roupas", tams:[36,38,40,42,44,46,48]},
  {id:"t1", nome:"Camiseta Básica Marinho", preco:49.90,  cat:"roupas", tams:["P","M","G","GG"], combina:true},
  {id:"t2", nome:"Camiseta Básica Branca",  preco:49.90,  cat:"roupas", tams:["P","M","G","GG"], combina:true},
];
