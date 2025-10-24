/* global save, load, qsParam */

document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('formIngresso');
  const sessaoSelect = document.getElementById('sessao');
  const lista = document.getElementById('listaIngressos');
  function loadSessoes(){
    const sessoes = load('sessoes'); const filmes = load('filmes'); const salas = load('salas');
    sessaoSelect.innerHTML = sessoes.map((s,i)=>{ const f=filmes[s.filme]; const sal=salas[s.sala]; return `<option value="${i}">${f?f.titulo:'-'} - ${sal?sal.nome:''} (${s.dataHora})</option>` }).join('') || '<option disabled>Sem sessões</option>';
    const preSel = qsParam('sess'); if(preSel!==null) sessaoSelect.value = preSel;
  }
  function render(){
    const ingressos = load('ingressos'); lista.innerHTML='';
    ingressos.forEach((ing,i)=>{
      const li = document.createElement('li'); li.className='card';
      li.innerHTML = `<div><strong>${ing.cliente}</strong> <div class="small">${ing.sessaoName} - Assento ${ing.assento}</div></div>
                      <div class="list-inline"><button class="button secondary" onclick="excluirIngresso(${i})">Excluir</button></div>`;
      lista.appendChild(li);
    });
  }
  window.excluirIngresso = i=>{ const ingressos = load('ingressos'); ingressos.splice(i,1); save('ingressos',ingressos); render(); }
  if(form){
    form.addEventListener('submit', e=>{
      e.preventDefault();
      const sessoes = load('sessoes'); const s = sessoes[form.sessao.value]; const filmes = load('filmes'); const salas = load('salas');
      const sessName = s ? (filmes[s.filme].titulo + ' - ' + (salas[s.sala] ? salas[s.sala].nome : '')) : 'Sessão';
      const ingresso = { cliente: form.cliente.value, cpf: form.cpf.value, assento: form.assento.value, pagamento: form.pagamento.value, sessaoIndex: form.sessao.value, sessaoName: sessName };
      const ingressos = load('ingressos'); ingressos.push(ingresso); save('ingressos',ingressos); form.reset(); render(); alert('Venda confirmada!');
    });
  }
  loadSessoes(); render();
});
