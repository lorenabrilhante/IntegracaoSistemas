const express = require("express");
require('dotenv').config();

const app = express();
app.use(express.json()); // deixando funcional

const porta = process.env.PORTA;

app.post("/webhook-pagamento", (req, res) =>{ //usando o express pra criar uma rota
    const evento = req.body;
    console.log("Webhook recebido!"); // mostrando algms informacoes osbre a requisicao
    console.log(`Tipo do evento: ${evento.tipo}`);
    console.log(`ID da Transação: ${evento.dados.id}`);
    console.log(`Valor: R$ ${evento.dados.valor}`)
    if(evento.tipo === "pagamento.confirmado"){
        console.log("Libere o produto para o cliente!");
    } else if (evento.tipo === "pagamento.falhou") {
        console.log("Envie um e-mail avisando sobre a falha.")
    }
    return res.status(200).send({status:"recebido"});
});

app.listen(3000, () => { // indicador de que está funcionando
    console.log("Servidor recebedor rodando na porta 3000");
})