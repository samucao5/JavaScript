class Carro
{
    constructor(modelo, cor)
    {
        this.modelo = modelo;
        this.cor = cor;
    }

    descreverCarro()
    {
        console.log(`o modelo deste carro e ${this.modelo} e tem como cor ${this.cor}`);
    }
}

const carro_1 = new Carro("fiesta", "prata");

console.log(carro_1);

carro_1.descreverCarro();

console.log(carro_1.modelo);

const carro_2 = new Carro("opala", "preto");

console.log(carro_2);
