

function escrevendoLetra(elemento) {
    const textoArray = elemento.textContent.split('');
    elemento.textContent = '';

    textoArray.forEach((letra, i) => {
        setTimeout(() => {
            elemento.textContent += letra;
        }, 75 * i);
    });
}

function descrevendoLetra(elemento) {
    
}

const titulo = document.querySelector('.digitando');

escrevendoLetra(titulo);

function menuMobol() {
    const ativaMenu = document.querySelector('.fa-bars');
    const navegacao = document.querySelector('.navegacao-primaria');
    const navMenu = document.querySelector('header .navegacao-primaria')


    ativaMenu.addEventListener('click', () => {
        ativaMenu.classList.toggle('fa-bars');
        ativaMenu.classList.toggle('fa-xmark');
        navegacao.classList.toggle('ativo');
        navMenu.classList.toggle('ativado')
    });
}

function sobreMim() {

    const divExperiencia = document.querySelectorAll('.experiencia_conteudo div');
    const liExperiencia = document.querySelectorAll('.experiencia_conteudo ul li')
    const divEducacao = document.querySelectorAll('.educacao_conteudo div');
    const liEducacao = document.querySelectorAll('.educacao_conteudo ul li');;

    divExperiencia[0].classList.add('ativo');
    liExperiencia[0].classList.add('ativo');
    divEducacao[0].classList.add('ativo');
    liEducacao[0].classList.add('ativo');

    function mostrarSlide(index) {
        divExperiencia.forEach((div) => {
            div.classList.remove('ativo');
        });
        liExperiencia.forEach((li) => {
            li.classList.remove('ativo');
        }); 
        divExperiencia[index].classList.add('ativo');
        liExperiencia[index].classList.add('ativo');

    }

    function mostrarSlide2(index) {
        divEducacao.forEach((div) => {
            div.classList.remove('ativo');
        });
        liEducacao.forEach((li) => {
            li.classList.remove('ativo');
        }); 
        divEducacao[index].classList.add('ativo');
        liEducacao[index].classList.add('ativo');

    }

    liExperiencia.forEach((event, index) => {
        event.addEventListener('click', () => {
            mostrarSlide(index);
        });
    });
    liEducacao.forEach((event, index) => {
        event.addEventListener('click', () => {
            mostrarSlide2(index);
        });
    });
}

sobreMim();
menuMobol();