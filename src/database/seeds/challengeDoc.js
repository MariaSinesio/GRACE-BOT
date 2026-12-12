const {MongoClient} = require('mongodb')
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../../../.env') });


const client = new MongoClient(process.env.DB);

async function run() {
    try{

        await client.connect();

        const database = client.db(process.env.DBNAME);
        const collectionName = database.collection('challenges')

     const challengesDocs = [
        {name: "Olá mundo!", difficulty: "easy", description: "Imprima a mensagem 'Olá mundo!' na tela."},
        {name: "Impar ou par?", difficulty: "easy", description: "Crie um programa que verifique se um número é impar ou par, caso seja impar, retorne um valor booleano true, caso seja par, retorne false."},
        {name: "Retorno das vogais", difficulty: "easy", description: "Crie um programa que receba uma entrada em formato de texto, avalie a presença de vogais e retorne true, caso possua alguma vogal e false, caso não possua." },
        {name: "Posso comprar?", difficulty: "easy", description: "Crie um programa que receba a idade de uma pessoa, caso a idade seja igual ou maior que 18, retorne true, caso seja menor do que a idade declarada, retorne false."}

    ];

    // Cuidado com idempotencia, o arquivo não deve ser executado mais de uma vez

    const result = await collectionName.insertMany(challengesDocs);
    console.log(`${result.insertedCount} desafios foram inseridos com sucesso!`);
    } catch(error){
        console.error("Erro ao adicionar os desafios", error);
    } 
    finally {
        await client.close()
    } 

}

run()