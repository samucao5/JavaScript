function checkNumber(n)
{
    const result = Number(n)

    if(Number.isNaN(result))
        {
            console.log("valor incorreto");
            return;
        }
    
    console.log("valor correto!");
    return result;
}

checkNumber(5);
checkNumber("z");
checkNumber({});
checkNumber("@");

