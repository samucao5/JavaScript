const numeros = [1,2,3,5,6,3];

numeros.forEach((numero) => 
{
    console.log(`o numero e ${numero}`);
});

const post = 
[
    {titulo: "primeiro post", categoria: "PHP"},
    {titulo: "Melhor linguagem de programação", categoria: "C++"},
    {titulo: "banco de dados", categoria: "SQL"},
]

post.forEach((posts) =>
{
    console.log(`nome do post ${posts.titulo}, assunto do post: ${posts.categoria}`);
})