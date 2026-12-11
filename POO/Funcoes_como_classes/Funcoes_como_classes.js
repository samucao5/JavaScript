function criarCachorro(nome, raca)
{
    const cachorro = Object.create({})

    cachorro.nome = nome;
    cachorro.raca = raca;

    return cachorro;
}

const bob = criarCachorro("bob", "vira lata");

console.log(bob);

const fred = criarCachorro("Fred", "pitbull");

console.log(fred);

console.log(Object.getPrototypeOf(fred));