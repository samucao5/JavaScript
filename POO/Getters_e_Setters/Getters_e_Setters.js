class Post
{
    constructor(titulo, descricao, tags)
    {
        this.titulo = titulo;
        this.descricao = descricao;
        this.tags = tags;
    }

    get exibirTitulo()
    {
        return `voce esta lendo: ${this.titulo}`;
    }

    set adicionarTags(tags)
    {
        const tagsArray = tags.split(", ");
        this.tags = tagsArray;
    }
}

const meuPost = new Post("Algum post", "É um post sobre programação");

console.log(meuPost);

console.log(meuPost.exibirTitulo);

meuPost.adicionarTags = "Programação, ingles, automação industrial";

console.log(meuPost);