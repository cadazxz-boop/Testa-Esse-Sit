function pesquisar (){

let texto = document.getElementById("buscar").ariaValueMax.toLocaleLowerCase();
let itens = document.querySelectorAll("#lista li");

itens.forEach(item => {
let nome = item. dataset.nome;
let preco =  item.dataset.preco;


if (nome.includes(texto) || preco.includes(texto)) {
item.style.display = "block";
} else {
     item.style.display = "none";
    }
  });
}


