import express from "express";

const port = 8080;
const app = express();

const extensoNum = [
    "zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"
];

function imparVerificar(value) {
    return value % 2 !== 0
};

app.use(express.json());

// 1) GET /impares/5,4,3,7,8,1,2 (Mostra no HTML somente os números ímpares)
//  Experimente acessar /dobrar-varios/2,5,4,2,10
// app.get("/dobrar-varios/:numeros", (req, res) => {
//   const numeros = req.params.numeros.split(",").map((numero) => Number(numero));
//   const dobros = numeros.map((numero) => numero * 2);
//   res.send(`<p>Os dobros dos números são: ${dobros.join(", ")}</p>`);
app.get("/impares/:numeros", (req, res) => {
    const numeros = req.params.numeros.split(",").map((numero) => Number(numero));
    const impar = numeros.filter(imparVerificar);
    res.send(`<p>${impar.join(', ')}</p>`);
});

//2) GET /por-extenso/1 (Mostra o número por extenso na tela, se 1 mostra um, se 2 mostra dois
// ... fazer para os números entre 0 e 10)
app.get("/por-extenso/:number", (req, res) => {
    const index = parseInt(req.params.number, 10);
    res.send(`<p>${extensoNum[index]}</p>`);


});

// 3) GET /somatorio/2,5,6,7,2,1 (Mostra no HTML o somatório dos números)
app.get("/somatorio/:numeros", (req, res) => {
    const nums = req.params.numeros.split(",").map((n) => Number(n));
    const somador = nums.reduce((acc, atual) => acc + Number(atual), 0);
    res.send(`<p>A soma é: ${somador}</p>`);
});

// 4) GET /contar-ate/5 (Mostra no HTML a contagem até o número. Se 3, mostra 1, 2, 3. Se 5, 
// mostra 1, 2, 3, 4, 5. Precisa funcionar com qualquer número inteiro!)
app.get("/contador/:num", (req, res) => {
    const limite = parseInt(req.params.num)
    const contagem = Array.from({ length: limite }, (_, i) => i + 1);
    res.send(`<p> ${contagem.join(", ")}</p>`)
})

// Experimente acessar:
// /cores/red
// /cores/blue
// /cores/verde
// app.get("/cores/:corEscolhida", (req, res) => {
//   const corEscolhida = req.params.corEscolhida;
//   corEscolhida === "red" &&
//     res.send('<h1 style="background-color: red">Vermelho</h1>');

//   corEscolhida === "blue" &&
//     res.send('<h1 style="background-color: blue">Azul</h1>');

//   corEscolhida !== "red" &&
//     corEscolhida !== "blue" &&
//     res.send("<span>Cor não encontrada</span>");
// });

//5) GET /caixa/blue/200/100 (Mostra na tela uma div da cor blue com 200 de width e 100 de height)
app.get("/:cor/:w/:h", (req, res) => {
    const corEscolhida = req.params.cor;
    const largura = parseInt(req.params.w);
    const altura = parseInt(req.params.h);
    res.send(`<h1 style="background-color: ${corEscolhida}; height: ${altura}px; width: ${largura}px">${corEscolhida}</h1>`);
    console.log(largura, altura, corEscolhida)
})

app.listen(8080, () => {
    console.log("Servidor online")
});
