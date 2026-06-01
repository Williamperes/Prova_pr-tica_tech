// BOTÃO MOSTRAR MAIS
const btnMostrar = document.getElementById('btnMostrar');
const extra = document.getElementById('extra');

btnMostrar.addEventListener('click', () => {
  extra.classList.toggle('hidden');

  if (extra.classList.contains('hidden')) {
    btnMostrar.textContent = 'Mostrar mais';
  } else {
    btnMostrar.textContent = 'Mostrar menos';
  }
});

// BOTÃO CONTATO
const btnContato = document.getElementById('btnContato');

btnContato.addEventListener('click', () => {
  alert('Obrigado pelo contato! Em breve responderemos.');
});

//mudar tema página
 
    const botao = document.getElementById('btnTema');
    const body = document.querySelector('body');

    botao.addEventListener('click', function () {
      body.classList.toggle('dark');
      body.classList.toggle('light');
    });
