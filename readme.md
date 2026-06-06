# Moggar alunos 4.1

Observe o seguinte código:

```js
// Experimente acessar:
// /cores/red
// /cores/blue
// /cores/verde
app.get("/cores/:corEscolhida", (req, res) => {
  const corEscolhida = req.params.corEscolhida;
  corEscolhida === "red" &&
    res.send('<h1 style="background-color: red">Vermelho</h1>');

  corEscolhida === "blue" &&
    res.send('<h1 style="background-color: blue">Azul</h1>');

  corEscolhida !== "red" &&
    corEscolhida !== "blue" &&
    res.send("<span>Cor não encontrada</span>");
});

// Experimente acessar /dobrar/12
app.get("/dobrar/:numero", (req, res) => {
  const dobro = Number(req.params.numero) * 2;
  res.send(`<p>O dobro do número é: ${dobro}<p>`);
});

// Experimente acessar /dobrar-varios/2,5,4,2,10
app.get("/dobrar-varios/:numeros", (req, res) => {
  const numeros = req.params.numeros.split(",").map((numero) => Number(numero));
  const dobros = numeros.map((numero) => numero * 2);
  res.send(`<p>Os dobros dos números são: ${dobros.join(", ")}</p>`);
});

// Experimente acessar /oi/Duda/Velho
app.get("/oi/:nome/:sobrenome", (req, res) => {
  const nome = req.params.nome;
  const sobrenome = req.params.sobrenome;
  const nomeCompleto = `${nome} ${sobrenome}`;
  res.send(`Oi, ${nomeCompleto}!`);
});
```

Após interpretar os códigos acima e testar os endpoints em uma aplicação Express, implemente os seguintes endpoints:

1) GET /impares/5,4,3,7,8,1,2 (Mostra no HTML somente os números ímpares)
2) GET /por-extenso/1 (Mostra o número por extenso na tela, se 1 mostra um, se 2 mostra dois... fazer para os números entre 0 e 10)
3) GET /somatorio/2,5,6,7,2,1 (Mostra no HTML o somatório dos números)
4) GET /contar-ate/5 (Mostra no HTML a contagem até o número. Se 3, mostra 1, 2, 3. Se 5, mostra 1, 2, 3, 4, 5. Precisa funcionar com qualquer número inteiro!)
5) GET /caixa/blue/200/100 (Mostra na tela uma div da cor blue com 200 de width e 100 de height)

OBS: Claro que os endpoints precisam funcionar com outros parâmetros. Por exemplo, /impares/1,2,3,4,5 tem que devolver 1, 3, 5. Também, /caixa/green/300/100 tem que desejar a div verde 300x100px.