const somaInfinita = (...args) => 
{
    let total = 0;

    for(let i = 0; i < args.length; i++)
    {
        total += args[i];
    }
        
    return total;

};

console.log(somaInfinita(5,5,5));

