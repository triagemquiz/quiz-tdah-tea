
const perguntas = ['A criança se distrai facilmente com sons ou estímulos ao redor?', 'Tem dificuldade para concluir tarefas simples?', 'Costuma esquecer instruções rapidamente?', 'Apresenta dificuldade em manter foco em brincadeiras ou estudos?', 'Fica inquieta mesmo em momentos que exigem calma?', 'Corre ou sobe em móveis em situações inadequadas?', 'Tem dificuldade em esperar a sua vez?', 'Interrompe conversas ou brincadeiras com frequência?', 'Fala excessivamente em situações inapropriadas?', 'Demonstra impulsividade em decisões simples?', 'Apresenta dificuldade em seguir regras?', 'Tem explosões emocionais desproporcionais à situação?', 'Fica frustrada com facilidade?', 'Apresenta dificuldade em lidar com mudanças de rotina?', 'Mostra resistência a novas experiências?', 'Prefere brincar sozinha na maior parte do tempo?', 'Evita contato visual frequente?', 'Tem dificuldade em compreender emoções de outras pessoas?', 'Apresenta comportamentos repetitivos?', 'Mostra sensibilidade excessiva a sons, luzes ou texturas?', 'Tem dificuldade em organizar materiais ou brinquedos?', 'Esquece objetos pessoais com frequência?', 'Tem dificuldade em iniciar tarefas?', 'Parece não ouvir quando é chamada?', 'Demonstra dificuldade em planejar atividades simples?', 'Apresenta atraso em habilidades sociais para a idade?', 'Tem dificuldade em manter amizades?', 'Mostra desinteresse por atividades em grupo?', 'Tem dificuldade em expressar sentimentos?', 'Demonstra cansaço mental com facilidade?'];

const quiz = document.getElementById("quiz");

perguntas.forEach((p, i) => {
  quiz.innerHTML += `
  <div class="question">
    <p><strong>${i+1}. ${p}</strong></p>
    <label><input type="radio" name="q${i}" value="1"> Sim</label><br>
    <label><input type="radio" name="q${i}" value="0"> Não</label>
  </div>`;
});

function finalizarQuiz() {
  let score = 0;
  perguntas.forEach((_, i) => {
    const r = document.querySelector(`input[name="q${i}"]:checked`);
    if (r) score += Number(r.value);
  });

  localStorage.setItem("resultadoQuiz", score);
  window.location.href = "pagamento.html";
}
