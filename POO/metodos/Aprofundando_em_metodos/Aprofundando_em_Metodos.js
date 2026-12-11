const pessoa = 
{
    nome: "samuel",
    getNome: function()
    {
        return this.nome;
    },

    setNome: function(novoNome)
    {
        this.nome= novoNome;
    }
};

console.log(pessoa.nome);

console.log(pessoa.getNome());

pessoa.setNome("fernando");

console.log(pessoa.getNome());