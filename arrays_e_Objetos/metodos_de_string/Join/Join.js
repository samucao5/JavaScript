const frase = "O rato roeu a roupa do rei de roma";
const arrayDaFrase = frase.split(" ");

//
const fraseDeNovo = arrayDaFrase.join(" ");

console.log(arrayDaFrase);

console.log(fraseDeNovo);

const produtos = ["mouse", "abacaxi", "laranja", "monitor"];


const lista_De_compra = `preciso comprar: ${produtos.join(", ")}`;

console.log(lista_De_compra);
