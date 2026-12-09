const carro = 
{
    motor: 2.0,
    marca: "VW",
    modelo: "Tiguan",
    km: 20000,
}

console.log(carro);

carro.portas = 4;

console.log(carro);

delete carro.km;

console.log(carro);