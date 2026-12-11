function Cachorro(nome, raca)
{
    this.nome = nome
    this.raca = raca
}

const husky = new Cachorro("luppy", "husky");

console.log(husky)


Cachorro.prototype.uivar = function()
{
    console.log("AUUUUUU!");
}

console.log(Cachorro.prototype);

husky.uivar();