/* global save, load, qsParam */

document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('formSessao');
  const lista = document.getElementById('listaSessoes');
  const filmeSelect = document.getElementById('filme');
  const salaSelect = document.getElementById('sala');
  function loadSelects(){
    const filmes = load('filmes'); const salas = load('salas');
    filmeSelect.innerHTML = filmes.map((f,i)=>`<option value="${i}">${f.titulo} (${f.duracao})</option>`).join('') || '<option disabled>Sem filmes</option>';
    salaSelect.innerHTML = salas.map((s,i)=>`<option value="${i}">${s.nome} - ${s.capacidade}</option>`).join('') || '<option disabled>Sem salas</option>';
  }
  function render(){
    const sessoes = load('sessoes');
    lista.innerHTML='';
    sessoes.forEach((s,i)=>{
      const filmes = load('filmes'); const salas = load('salas');
      const f = filmes[s.filme]; const sal = salas[s.sala];
      const li = document.createElement('li'); li.className='card';
      li.innerHTML = `<div><strong>${f?f.titulo:'-'} </strong><span class="small">${sal?sal.nome:''}</span><div class="small">${s.dataHora} - R$${s.preco}</div></div>
                      <div class="list-inline"><a class="button" href="venda-ingressos.html?sess=${i}">Comprar</a> <button class="button secondary" onclick="excluirSessao(${i})">Excluir</button></div>`;
      lista.appendChild(li);
    });
  }
  window.excluirSessao = i=>{ const sessoes = load('sessoes'); sessoes.splice(i,1); save('sessoes',sessoes); render(); }
  if(form){
    form.addEventListener('submit', e=>{
      e.preventDefault();
      const s = { filme: form.filme.value, sala: form.sala.value, dataHora: form.dataHora.value, preco: form.preco.value, idioma: form.idioma.value, formato: form.formato.value };
      const sessoes = load('sessoes'); sessoes.push(s); save('sessoes',sessoes); form.reset(); render(); alert('Sessão salva!');
    });
  }
  loadSelects(); render();
});
