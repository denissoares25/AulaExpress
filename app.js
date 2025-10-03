// importa o modulo EXpress
// const voce ja deve colocar o valor
const express = require("express");

//  criar uma instancia do Express, que representa o aplicativo web 
//  alt+z quebra a linha
const app = express();

// Define o numero da porta onde o servidor vai escutar a requisiçoes
const PORT = 8081;

// Inicia o servidor que fica "escutando" na porta definida 
// SEMPRE A ULTIMA LINHA DO CODIGO
// log é um registro de acontecimento da aplicaçao

app.listen(PORT, ()=>{
    console.log(`Servidor rodando na porta ${PORT}`);
});