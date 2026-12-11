const cachorro = 
{
    raca: null,
    patas: 4,
}

const pastorAlemao = Object.create(cachorro);

pastorAlemao.raca = "pastor Alemão";

console.log(pastorAlemao.raca);

console.log(pastorAlemao.patas);

const buldog = Object.create(cachorro);

buldog.raca = "buldog";

console.log(buldog.raca);

console.log(buldog.patas);