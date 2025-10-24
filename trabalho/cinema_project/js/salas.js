/* global save, load */

document.addEventListener('DOMContentLoaded', ()=>{
  if(!localStorage.getItem('salas')) save('salas', [{ nome: 'Sala 1', capacidade: 80, tipo: '2D' }]);
  const form = document.getElementById('formSala');
  const lista = document.getElementById('listaSalas');
  function render(){
    const salas = load('salas');
    lista.innerHTML='';
    salas.forEach((s,i)=>{
      const li = document.createElement('li'); li.className='card';
      li.innerHTML = `<div><strong>${s.nome}</strong> <span class="small">(${s.tipo})</span><div class="small">Capacidade: ${s.capacidade}</div></div>
                      <div class="list-inline"><button class="button secondary" onclick="excluirSala(${i})">Excluir</button></div>`;
      lista.appendChild(li);
    });
  }
  window.excluirSala = i=>{ const salas = load('salas'); salas.splice(i,1); save('salas',salas); render(); }
  if(form){
    form.addEventListener('submit', e=>{
      e.preventDefault();
      const s = { nome: form.nome.value, capacidade: 80, tipo: form.tipo.value };
      const salas = load('salas'); salas.push(s); save('salas',salas); form.reset(); render(); alert('Sala adicionada! (capacidade fixa 80)');
    });
  }
  render();
});
