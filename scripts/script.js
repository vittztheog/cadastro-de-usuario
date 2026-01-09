// Serve apenas pra olhar no console e ter certeza que o arquivo .js carregou.
console.log("O JavaScript está funcionando!");

// Cria uma variável chamada 'cepInput' e guarda nela o campo <input> do HTML.
const cepInput = document.getElementById("cep")

// O "VIGIA" (EVENT LISTENER)
// Ele fica esperando o evento "blur" acontecer.
// "Blur" = quando o usuário tira o foco do campo (clica fora ou aperta Tab).
cepInput.addEventListener("blur", () => {

    // Apenas para testes: Mostra no console o que o usuário digitou (ex: "01001-000").
    console.log(cepInput.value)

    // LIMPEZA DOS DADOS (REGEX)
    // Cria uma nova variável pegando o valor digitado e aplicando um filtro.
    // replace(/\D/g, '') -> "Troque tudo que NÃO for Dígito (\D) por vazio".
    // Isso remove traços, pontos e espaços.
    const cepLimpo = cepInput.value.replace(/\D/g, '');

    // Só continua se, depois de limpar, sobrarem exatamente 8 números.
    if (cepLimpo.length === 8) {

        // Cria o endereço da API usando crases (Template String) para inserir o número do CEP no meio.
        const url = `https://viacep.com.br/ws/${cepLimpo}/json/`;

        // O comando fetch vai até esse endereço na internet buscar os dados.
        fetch(url)
            // O .json() abre esse pacote e converte para um Objeto JavaScript.
            .then(resposta => resposta.json())

            // Dados prontos para uso (logradouro, bairro, etc).
            .then(dados => {
                console.log(dados); // Mostra o objeto completo no console para você conferir.

                // Busca os campos de Rua, Bairro, Cidade e Estado pelo ID no HTML...
                // ...e define o valor (.value) deles igual ao que veio da API.
                document.getElementById('rua').value = dados.logradouro;
                document.getElementById('bairro').value = dados.bairro;
                document.getElementById('cidade').value = dados.localidade; // ViaCEP chama cidade de "localidade"
                document.getElementById('estado').value = dados.uf;
            })
            // Se a internet cair ou o servidor falhar, o erro cai aqui.
            .catch(erro => console.error("Erro na requisição:", erro));

    } else {
        // Se a pessoa digitou menos ou mais de 8 números, avisa no console.
        console.log("CEP inválido! Digite 8 números.")
    }
})