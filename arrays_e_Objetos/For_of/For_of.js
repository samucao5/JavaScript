const somaInfinita2 = (...args) => 
{
    let total = 0;

    for(numeros of args)
    {
        total += numeros;
    }
        
    return total;

};

console.log(somaInfinita2(5,3,34,351,1,23,51));