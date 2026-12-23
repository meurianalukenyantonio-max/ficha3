const express = require("express");
const app = express();

// Configuração do EJS como motor de template
app.set("view engine", "ejs");
app.set("views", "./views");

// Disponibilizar ficheiros estáticos (incluindo o Bootstrap)
app.use("/bootstrap", express.static("node_modules/bootstrap/dist"));
app.use("/static", express.static("public"));

// Rota para o Exercício 2
app.get("/ex2", (req, res) => {
    res.render("pages/ex2");
});

// Rota para o Exercício 4 
app.get("/students", (req, res) => {
    const students = [
        { name: "Meuriana Costa", address: "Coimbra", course: "Multimédia", date: "2024-01-15", active: true },
        { name: "João Santos", address: "Lisboa", course: "Informática", date: "2024-02-20", active: false },
        { name: "Maria Costa", address: "Porto", course: "Design", date: "2024-03-10", active: true }
    ];
    
    res.render("student/index", { students });
});
// Rota para o Exercício 6 
app.get("/ex6", (req, res) => {
    res.render("pages/ex6");
});
// Iniciar o servidor na porta 3000 (fica SEMPRE no fim!)
app.listen(3000, () => {
    console.log("Servidor a correr em http://localhost:3000");
});
// Rota para o Exercício 8 
app.get("/ex8", (req, res) => {
    res.render("pages/ex8");
});
// Rota para o Exercício 9 
app.get("/ex9", (req, res) => {
    res.render("pages/ex9");
});
// 2. Iniciar o servidor (Fica SEMPRE no verdadeiro fim do ficheiro!)
app.listen(3000, () => {
    console.log("Servidor a correr em http://localhost:3000");
});
// 2. Iniciar o servidor (Fica SEMPRE no verdadeiro fim do ficheiro!)
app.listen(3000, () => {
    console.log("Servidor a correr em http://localhost:3000");
});
// Rota para o Exercício 8
app.get("/ex8", (req, res) => {
    res.render("pages/ex8");
});

// Rota para o Exercício 9
app.get("/ex9", (req, res) => {
    res.render("pages/ex9");
});

// 1. Configurar a pasta pública para os ficheiros estáticos (imagens, css, etc.)
app.use('/static', express.static('public'));

// 2. Iniciar o servidor (Fica SEMPRE no verdadeiro fim do ficheiro!)
app.listen(3000, () => {
    console.log("Servidor a correr em http://localhost:3000");
});
// Rota para o Exercício 8
app.get("/ex8", (req, res) => {
    res.render("pages/ex8");
});

// Rota para o Exercício 9
app.get("/ex9", (req, res) => {
    res.render("pages/ex9");
});

// 1. Configurar a pasta pública para os ficheiros estáticos (imagens, css, etc.)
app.use('/static', express.static('public'));

// 2. Iniciar o servidor (Fica SEMPRE no verdadeiro fim do ficheiro!)
app.listen(3000, () => {
    console.log("Servidor a correr em http://localhost:3000");
});