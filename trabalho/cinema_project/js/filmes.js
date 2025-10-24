/* global save, load */

document.addEventListener('DOMContentLoaded', ()=>{
  const defaultFilms = [
    { titulo: "O Rei Leão", genero: "Aventura e Ação", descricao: "Clássico da Disney.", classificacao: "Livre", duracao: "1h40m", estreia: "", minutos:100 },
    { titulo: "Madagascar", genero: "Aventura e Ação", descricao: "Animação divertida.", classificacao: "Livre", duracao: "1h45m", estreia: "", minutos:105 },
    { titulo: "Homem-Aranha: De Volta ao Lar", genero: "Aventura e Ação", descricao: "Herói jovem retorna.", classificacao: "12", duracao: "2h35m", estreia: "", minutos:155 }
  ];
  if(!localStorage.getItem('filmes')) save('filmes', defaultFilms);
  const form = document.getElementById('formFilme');
  const lista = document.getElementById('listaFilmes');
  function render(){
    const filmes = load('filmes');
    lista.innerHTML='';
    filmes.forEach((f,i)=>{
      const li = document.createElement('li'); li.className='card';
      li.innerHTML = `<div><strong>${f.titulo}</strong> <span class="small">(${f.genero})</span><div class="small">${f.duracao} - ${f.classificacao}</div></div>
                      <div class="list-inline"><button class="button secondary" onclick="excluirFilme(${i})">Excluir</button></div>`;
      lista.appendChild(li);
    });
  }
  window.excluirFilme = i=>{ const filmes = load('filmes'); filmes.splice(i,1); save('filmes',filmes); render(); }
  if(form){
    form.addEventListener('submit', e=>{
      e.preventDefault();
      const f = { titulo: form.titulo.value, genero: form.genero.value || 'Aventura e Ação', descricao: form.descricao.value, classificacao: form.classificacao.value, duracao: form.duracao.value, minutos: parseInt(form.minutos.value)||0 };
      const filmes = load('filmes'); filmes.push(f); save('filmes',filmes); form.reset(); render();
      alert('Filme adicionado!');
    });
  }
  render();
});
