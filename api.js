// --- EX 1
async function monitorarAcessos() {
    const resp = await fetch("https://jsonplaceholder.typicode.com/users");
    const dado = await resp.json();
    console.log("EX 1");
    dado.forEach(item => console.log(`User: ${item.name} - Contato: ${item.email}`));
}
monitorarAcessos();


// --- EX 2
async function exibirPessoas() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const listaFinal = await response.json();
    const resultado = document.getElementById("users");
    
    listaFinal.forEach(obj => {
        resultado.innerHTML += `<p><strong>${obj.name}</strong> - ${obj.email}</p>`;
    });
}
exibirPessoas();


// --- EX 3 
async function carregarPosts() {
    const api = await fetch("https://jsonplaceholder.typicode.com/posts");
    const colecao = await api.json();
    const mural = document.getElementById("feed-noticias");

    colecao.slice(0, 3).forEach(msg => {
        mural.innerHTML += `
            <div class="post-item">
                <h4>${msg.title}</h4>
                <p>${msg.body}</p>
            </div>`;
    });
}
carregarPosts();


// --- EX 4
const meuForm = document.getElementById("form-cadastro");
meuForm.addEventListener("submit", (evento) => {
    evento.preventDefault();
    
    const h3Text = document.getElementById("campo-head").value;
    const pText = document.getElementById("campo-body").value;
    const display = document.getElementById("mural");

    const blocoNovo = document.createElement("div");
    blocoNovo.className = "card";
    blocoNovo.innerHTML = `<h3>${h3Text}</h3><p>${pText}</p>`;

    display.appendChild(blocoNovo);
    meuForm.reset();
});


// --- EX 5
const acionador = document.getElementById("sincronizar");
acionador.addEventListener("click", async () => {
    const peticion = await fetch("https://jsonplaceholder.typicode.com/posts/1"); 
    const objeto = await peticion.json();
    const areaTexto = document.getElementById("resposta");

    areaTexto.innerHTML = `
        <div class="card">
            <p><em>Importado do Servidor:</em></p>
            <h3>${objeto.title}</h3>
        </div>`;
});