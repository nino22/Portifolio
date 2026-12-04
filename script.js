function escrevendoLetra(elemento) {
    const textoArray = elemento.textContent.split('');
    elemento.textContent = '';

    textoArray.forEach((letra, i) => {
        setTimeout(() => {
            elemento.textContent += letra;
        }, 75 * i);
    });
}

const titulo = document.querySelector('.digitando');

escrevendoLetra(titulo);

const ativaMenu = document.querySelector('.fa-bars');
const navegacao = document.querySelector('.navegacao-primaria');
const navMenu = document.querySelector('header .navegacao-primaria')


ativaMenu.addEventListener('click', () => {
    ativaMenu.classList.toggle('fa-bars');
    ativaMenu.classList.toggle('fa-xmark');
    navegacao.classList.toggle('ativo');
    navMenu.classList.toggle('ativado')
});