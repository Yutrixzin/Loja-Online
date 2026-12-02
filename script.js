const carrinho = [];
function guardarProduto(produto, event){

const elemento = event.currentTarget.parentElement;  //identifica o cartão do produto

const preco = elemento.querySelector("p");  // Ele pega o elemento guardado 

const textPreco = preco.textContent;   //Ele pega o texto digitado

const precoFormatado = textPreco.replace("R$ ", "").replace(".", "");  //Ele remove o texto "R$"

const  precoLimpo= precoFormatado.replace("," , "."); //utilizamos ponto como separador decimal

const precoNumerico = Number(precoLimpo); //transforma o texto em número de cálculo

console.log(precoNumerico); //Mostra o valor no console


carrinho.push({
nome:produto,
preco:precoNumerico

});

atualizarTela();

}

function atualizarTela(){

                   const lista = document.getElementById("lista-carrinho");

                   const total = document.getElementById("total");


                   let soma = 0;

                   carrinho.forEach(produto => {

                   soma+= produto.preco;
                   });
                   total.textContent = "total: R$" + soma.toFixed(2);

                    lista.textContent = "";

                    carrinho.forEach(produto => {      //Correto
      
                   const item = document.createElement("li");
                  
                   item.textContent =  produto.nome + " - R$ " + produto.preco.toFixed(2);




                   lista.appendChild(item);
                   const botao = document.createElement("button");

                  botao.textContent = "remover";
             botao.style.cursor = "pointer";
         botao.style.marginLeft = "10px";
      botao.style.display = "block";
      
                   item.appendChild(botao);
      
             botao.onclick = () => {

        removerProduto(produto);

               }
         });
   }

function removerProduto(produto) {

                  const indice = carrinho.indexOf(produto);

              carrinho.splice(indice, 1);

atualizarTela();



}


 const input = document.getElementById("pesquisa");

 const produtos = document.querySelectorAll(".produto");

const tituloGamer = document.querySelector(".título-gamer");
   
const tituloCamisa = document.querySelector(".título-camisa");

const grupoProdutos = document.querySelectorAll(".produtos");

const form = document.getElementById("form-pesquisa");

const mensagem = document.getElementById("mensagem");

 form.addEventListener("submit", (event) => {   //Detecta o envio do usuário

                 event.preventDefault();  

                let quantidadeResultados = 0;

                produtos.forEach(produto => {

            if(produto.textContent.toLowerCase().includes(input.value.toLowerCase())){

         produto.style.display = "block";

       quantidadeResultados++;

       }
      
else {

               produto.style.display = "none";

          }
      });

grupoProdutos.forEach(grupo => { 

              if(quantidadeResultados=== 0) {
              mensagem.textContent = "Nenhum produto foi encontrado.";
              } else {
                     mensagem.textContent = "";
              }

              const produtosDoGrupo = grupo.querySelectorAll(".produto");
              let resultadosDoGrupo = 0;
              produtosDoGrupo.forEach(produto => {
      
      
             if(produto.textContent.toLowerCase().includes(input.value.toLowerCase())){

       resultadosDoGrupo++;

}
       
      });


             if(resultadosDoGrupo===0){

        grupo.style.display = "none";

} else {

        grupo.style.display = "block";

}

        if(grupo.classList.contains("grupo-camisa")){

        if(resultadosDoGrupo=== 0)

       tituloCamisa.style.display = "none";

else {

       tituloCamisa.style.display = "block";

}
}

       if(grupo.classList.contains("grupo-gamer")){

       if(resultadosDoGrupo=== 0)

       tituloGamer.style.display = "none";

else {

       tituloGamer.style.display = "block";

                               }
                        }
              });
      });
