try
{
    const value = checkNumber("asd");
    if (!value)
    {
        throw new Error("Valores invalidos");
    }
}catch(error)
{
    console.log(`erro no programa ${error}`);
}
finally
{
    console.log("meu nome e samuel");
}