let nome =document.querySelector(".nome");
let personagem = document.querySelector(".personagem");

function escolherPersonagem(nomepersonagem, imagemPersonagem, corpersonagem){

    console.log(nomepersonagem, imagemPersonagem, corpersonagem);
    nome.innerHTML = nomepersonagem;
    personagem.src = imagemPersonagem;
   nome.style.color = corpersonagem; 
}
