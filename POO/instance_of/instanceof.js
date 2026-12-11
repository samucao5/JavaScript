class Mamifero 
{
    constructor(patas)
    {
        this.patas = patas;
    }
}

class Lobo extends Mamifero
{
    constructor(patas, nome)
    {
        super(patas)
        {
            this.nome = nome;
        }
    }
}

const wolf = new Lobo(4, "branquinho");

console.log(wolf);

console.log(wolf.patas);

console.log(wolf instanceof Lobo);

console.log(Lobo instanceof Mamifero);

console.log(new Lobo(4, "true") instanceof Mamifero);