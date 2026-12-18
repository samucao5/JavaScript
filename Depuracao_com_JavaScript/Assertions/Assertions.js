function checkArray(arr)
{
    if(arr.length === 0)
        {
            throw new Error("o array precisa ter elementos");
        }
    else
        {
            console.log(`O array tem ${arr.length} elementos`);
        }
}

checkArray([1,2,4]);