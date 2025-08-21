const form = document.getElementById('form-aluno');
const listaAlunos = document.getElementById('lista-alunos');
const buscar = document.getElementById('buscar');

let alunos = JSON.parse(localStorage.getItem('alunos')) || [];

// Função para gerar número de matrícula aleatório (6 dígitos) e único
function gerarMatricula() {
    let matricula;
    do {
        matricula = Math.floor(100000 + Math.random() * 900000).toString();
    } while (alunos.some(a => a.matricula === matricula));
    return matricula;
}

// Função para renderizar tabela
function renderizar() {
    listaAlunos.innerHTML = '';
    const termo = buscar.value.toLowerCase();
    alunos.filter(a => a.nome.toLowerCase().includes(termo) || a.matricula.includes(termo))
          .forEach((aluno, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${aluno.nome}</td>
            <td>${aluno.matricula}</td>
            <td>${aluno.curso}</td>
            <td>${aluno.idade}</td>
            <td>
                <button class="edit" onclick="editar(${index})">Editar</button>
                <button class="delete" onclick="excluir(${index})">Excluir</button>
            </td>
        `;
        listaAlunos.appendChild(tr);
    });
}

// Adicionar aluno
form.addEventListener('submit', e => {
    e.preventDefault();
    const aluno = {
        nome: document.getElementById('nome').value,
        matricula: gerarMatricula(), // Matrícula automática
        curso: document.getElementById('curso').value,
        idade: parseInt(document.getElementById('idade').value)
    };

    alunos.push(aluno);
    localStorage.setItem('alunos', JSON.stringify(alunos));
    form.reset();
    renderizar();
});

// Editar aluno
function editar(index) {
    const aluno = alunos[index];
    document.getElementById('nome').value = aluno.nome;
    document.getElementById('curso').value = aluno.curso;
    document.getElementById('idade').value = aluno.idade;

    // Ao editar, mantém a mesma matrícula
    alunos.splice(index, 1);
    localStorage.setItem('alunos', JSON.stringify(alunos));
    renderizar();
}

// Excluir aluno
function excluir(index) {
    if (confirm('Deseja realmente excluir este aluno?')) {
        alunos.splice(index, 1);
        localStorage.setItem('alunos', JSON.stringify(alunos));
        renderizar();
    }
}

// Pesquisa dinâmica
buscar.addEventListener('input', renderizar);

// Render inicial
renderizar();
