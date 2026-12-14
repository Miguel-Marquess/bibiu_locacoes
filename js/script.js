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
        span.textContent = span.textContent === " - " ? " + " : " - ";
        span.classList.toggle('aberto');
        const paragrafo = element.querySelector('.paragrafo');
        paragrafo.classList.toggle('aberto');
    })
});

/* --- formulário de contato --- */
const form = document.querySelector('#form-orcamento')
const status = document.querySelector('#status-form')
const whatsapp = document.querySelector('#whatsapp')

// máscara simples: (84) 90000-0000

if (whatsapp) {
    whatsapp.addEventListener('input', () => {
    let n = whatsapp.value.replace(/\D/g, '').slice(0, 11)
    if (n.length > 6) n = `(${n.slice(0,2)}) ${n.slice(2,7)}-${n.slice(7)}`
    else if (n.length > 2) n = `(${n.slice(0,2)}) ${n.slice(2)}`
    whatsapp.value = n
    })
}

else if (form) {
    form.addEventListener('submit', (evento) => {
    evento.preventDefault()
    status.hidden = false
    status.textContent = 'Solicitação enviada! Nossa equipe entrará em contato em breve.'
    form.reset()
})
}

// adiciona hover no equipamento escolhido na aba de equipamentos

const equipamentos = document.querySelectorAll('#produtos-equipamentos article');
const botaoEscolhido = document.querySelectorAll('#busca-equipamentos .itens');

botaoEscolhido.forEach((botao) => {
    botao.addEventListener('click', () => {
        const escolhido = botao.textContent.toLowerCase();
        
        botaoEscolhido.forEach((outrobotao) => {
            outrobotao.classList.remove('botao-escolhido');
        })

        botao.classList.add('botao-escolhido');
        
        equipamentos.forEach((equipamento) => {
            const todos = escolhido === 'todos';
            const selecionado = equipamento.dataset.trilha === escolhido;

            console.log(equipamento)

            equipamento.classList.toggle('tirar-foco', !todos && !selecionado);
            equipamento.classList.toggle('escolhido', !todos && selecionado);
        console.log(botao)

        })
    })
})
