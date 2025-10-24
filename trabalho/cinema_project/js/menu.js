document.addEventListener('DOMContentLoaded', ()=>{
  const el = document.getElementById('menu');
  if(!el) return;
  el.innerHTML = `
    <a href="index.html">Início</a>
    <a href="cadastro-filmes.html">Filmes</a>
    <a href="cadastro-salas.html">Salas</a>
    <a href="cadastro-sessoes.html">Sessões</a>
    <a href="venda-ingressos.html">Vendas</a>
    <a href="sessoes.html">Listagem</a>
  `;
});