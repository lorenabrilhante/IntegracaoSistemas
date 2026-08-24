const axios = require ('axios');
const URL_DO_CLIENTE = 'http://localhost:3000/webhook-pagamento';
async function dispararEvento(){
    const payload = {
        tipo: 'pagamento.confirmado',
        data_criacao: new Date().toISOString(),
        dados:{
            id: 'pay_9823347123',
            valor: '150.00',
            status: 'aprovado'
        }
    };

    console.log('Processando evento interno no sistema...');
    console.log('Disparando webhook para o cliente...');

    try {
        const resposta = await axios.post(URL_DO_CLIENTE, payload, {
            headers: {
                'Content-Type': 'application/json',
                'X-Signature': 'token_de_seguranca_123'
            }
        });

        console.log(`Webhook entregue com sucesso! Status da resposta: $ {resposta.status}`);
       } catch (erro) {
            console.error('Falha ao entregar webhook:', erro.message);
        }
    }

    dispararEvento();