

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
    const liEducacao = document.querySelectorAll('.educacao_conteudo ul li');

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

const listALL = document.querySelectorAll('.projetos_armazenamento ul li')
const buttonGeral = document.querySelectorAll('.projetos_modelos ul li')
const buttonAll  = document.querySelectorAll('.projetos_modelos .all')

function removerClick(index) {
    buttonGeral.forEach((item) => {
        item.classList.remove('ativo')
    })
    buttonGeral[index].classList.add('ativo')
    
}
buttonGeral.forEach((item, index) => {
    item.addEventListener('click', ()=>{
        removerClick(index)
    })
})
listALL.forEach((item)=>{
    item.classList.add('ativo')
})

function mostrarLista(lista, button = "all") {
    lista.forEach((item)=>{
        item.classList.remove('ativo');
    })

    if (button == 'front-end') {
        lista[0].classList.add('ativo')
        lista[1].classList.add('ativo')
    }
    if (button == 'back-end') {
        lista[2].classList.add('ativo')
        lista[3].classList.add('ativo')
    }
    if (button == 'fullstack') {
        lista[4].classList.add('ativo')
        lista[5].classList.add('ativo')
        lista[6].classList.add('ativo')
    }
    if (button == 'all') {
        lista[0].classList.add('ativo')
        lista[1].classList.add('ativo')
        lista[2].classList.add('ativo')
        lista[3].classList.add('ativo')
        lista[4].classList.add('ativo')
        lista[5].classList.add('ativo')
    }
}

buttonGeral.forEach((item)=>{
    item.addEventListener('click', (e)=>{
        let currentButton = e.target;
        if(currentButton.classList.contains('all')) {
            mostrarLista(listALL);
        }
        if(currentButton.classList.contains('front-end')) {
            mostrarLista(listALL, "front-end");
        }
        if(currentButton.classList.contains('back-end')) {
            mostrarLista(listALL, "back-end");
        }
        if(currentButton.classList.contains('fullstack')) {
            mostrarLista(listALL, "fullstack");
        }
        if(currentButton.classList.contains('all')) {
            mostrarLista(listALL, "all");
        }
    })
})