// Formulário em quatro etapas. É um protótipo: nada é enviado nem guardado.
const perguntas = {
  deslizamento: [
    ['O deslizamento já ocorreu ou está acontecendo agora?', ['Já ocorreu', 'Está acontecendo', 'Não ocorreu, apenas rachaduras', 'Não sei']],
    ['Há risco para pessoas, casas ou estradas próximas?', ['Sim, já foram atingidas', 'Sim, há risco iminente', 'Não, está distante']],
    ['Novas rachaduras ou movimentações estão surgindo?', ['Sim, aumentaram recentemente', 'Sim, mas permanecem iguais', 'Não, permanece estável', 'Não sei informar']],
    ['Qual a largura aproximada da rachadura?', ['Fina (como um fio de cabelo)', 'Média (até 5 mm)', 'Grossa (acima de 5 mm)']],
  ],
  geral: [
    ['A situação já ocorreu ou está acontecendo agora?', ['Já ocorreu', 'Está acontecendo', 'Pode acontecer', 'Não sei']],
    ['Há risco para pessoas, casas ou estradas próximas?', ['Sim, já foram atingidas', 'Sim, há risco iminente', 'Não, está distante']],
    ['A situação está piorando?', ['Sim', 'Não, permanece estável', 'Não sei informar']],
  ],
};

const el = (id) => document.getElementById(id);

function mostrarPerguntas() {
  const tipo = document.querySelector('input[name="tipo"]:checked');
  el('titulo-perguntas').textContent = tipo.nextElementSibling.textContent;
  el('perguntas').innerHTML = (perguntas[tipo.value] || perguntas.geral).map(([texto, respostas], i) => `
    <fieldset class="pergunta">
      <legend>${texto}</legend>
      <div class="respostas">${respostas.map((resposta, j) => `
        <div class="form-check">
          <input class="form-check-input" type="radio" name="p${i}" id="p${i}-${j}">
          <label class="form-check-label" for="p${i}-${j}">${resposta}</label>
        </div>`).join('')}
      </div>
    </fieldset>`).join('');
}

// Etapa 5 é a mensagem final.
function irPara(numero) {
  document.querySelectorAll('.conteudo').forEach((bloco) => { bloco.hidden = bloco.id !== `conteudo-${numero}`; });
  document.querySelectorAll('.etapa').forEach((etapa, i) => {
    etapa.classList.toggle('ativa', i + 1 === numero);
    etapa.classList.toggle('concluida', i + 1 < numero);
  });
  el('painel').scrollIntoView({ block: 'start' });
}

document.querySelectorAll('input[name="tipo"]').forEach((opcao) => opcao.addEventListener('change', mostrarPerguntas));
document.querySelectorAll('[data-ir]').forEach((botao) => botao.addEventListener('click', () => irPara(Number(botao.dataset.ir))));

el('anonimo').addEventListener('change', (evento) => { el('dados').disabled = evento.target.checked; });

el('usar-mapa').addEventListener('change', (evento) => {
  el('mapa').innerHTML = evento.target.checked
    ? '<iframe title="Mapa de Pará de Minas" src="https://www.google.com/maps?q=Par%C3%A1%20de%20Minas%2C%20MG&output=embed" width="100%" height="280" style="border:0" loading="lazy" referrerpolicy="no-referrer"></iframe>'
    : '';
});

el('arquivos').addEventListener('change', (evento) => {
  const nomes = [...evento.target.files].map((arquivo) => arquivo.name);
  el('nomes-arquivos').textContent = nomes.join(', ');
});

mostrarPerguntas();
