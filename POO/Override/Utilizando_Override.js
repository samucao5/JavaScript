class Humano
{
    constructor(nome, idade)
    {
        this.nome = nome;
        this.idade = idade;
    }
}

const samuel = new Humano("Samuel", 21);

console.log(samuel);

Humano.prototype.idade = "não definida";

console.log(samuel.idade);

console.log(Humano.prototype.idade);
