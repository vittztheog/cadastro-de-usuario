console.log("O JavaScript está funcionando!");

const cepInput = document.getElementById("cep");

const salvarDados = () => {
    localStorage.setItem('usuario-nome', document.getElementById('nome').value);
    localStorage.setItem('usuario-cep', document.getElementById('cep').value);
    localStorage.setItem('usuario-rua', document.getElementById('rua').value);
    localStorage.setItem('usuario-bairro', document.getElementById('bairro').value);
    localStorage.setItem('usuario-cidade', document.getElementById('cidade').value);
    localStorage.setItem('usuario-estado', document.getElementById('estado').value);
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById('nome').value = localStorage.getItem('usuario-nome') || "";
    document.getElementById('cep').value = localStorage.getItem('usuario-cep') || "";
    document.getElementById('rua').value = localStorage.getItem('usuario-rua') || "";
    document.getElementById('bairro').value = localStorage.getItem('usuario-bairro') || "";
    document.getElementById('cidade').value = localStorage.getItem('usuario-cidade') || "";
    document.getElementById('estado').value = localStorage.getItem('usuario-estado') || "";
})

cepInput.addEventListener("blur", () => {
    const cepLimpo = cepInput.value.replace(/\D/g, '');

    if (cepLimpo.length === 8) {
        const url = `https://viacep.com.br/ws/${cepLimpo}/json/`;
        fetch(url)
            .then(resposta => resposta.json())
            .then(dados => {
                document.getElementById('rua').value = dados.logradouro;
                document.getElementById('bairro').value = dados.bairro;
                document.getElementById('cidade').value = dados.localidade;
                document.getElementById('estado').value = dados.uf;
                
                salvarDados();
            })
            .catch(erro => console.error("Erro na requisição:", erro));
    }
})

document.getElementById('nome').addEventListener('input', salvarDados);