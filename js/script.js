const botao_hamburguer = document.querySelector('#btn-menu')
const menu_hamburguer = document.querySelector('#hamburguer')

botao_hamburguer.addEventListener('click', () => {
    botao_hamburguer.textContent = botao_hamburguer.textContent === '☰' ? 'X' : '☰';
    menu_hamburguer.classList.toggle('fechado');
    menu_hamburguer.classList.toggle('aberto');
    document.body.classList.toggle('menu-aberto');
})
const tema_atual = localStorage.getItem('tema');

if (tema_atual === 'escuro') {
    document.body.classList.add('escuro');
        document.querySelector('#modo-escuro').textContent = 'Modo claro';
}

const botao_escuro = document.querySelector('#modo-escuro');
botao_escuro.addEventListener('click', () => {
    document.body.classList.toggle('escuro');
    const tema = document.body.classList.contains('escuro') ? 'escuro' : 'claro';

    localStorage.setItem('tema', tema);

    botao_escuro.textContent = botao_escuro.textContent === "Modo escuro" ? "Modo claro" : "Modo escuro";
})

const duvidas = document.querySelectorAll('.duvidas')       

duvidas.forEach(element => {
    element.addEventListener('click', () => {
        const span = element.querySelector('.duvidas-span')
        span.textContent = span.textContent === " - " ? "x" : " - ";
        span.classList.toggle('aberto');
        const paragrafo = element.querySelector('.paragrafo');
        paragrafo.classList.toggle('aberto');
    })
});