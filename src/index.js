const { Client, GatewayIntentBits} = require('discord.js'); // Importa as classes necessárias
const fs = require('node:fs');
const path = require('node:path');
const {token} = require('../config.json');
const { connectToMongoDB } = require('./database/mongose.js');


const client = new Client({ 
    intents: [GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildMessages, 
        GatewayIntentBits.MessageContent, 
        GatewayIntentBits.GuildMembers] }); // garante o funcionamento, ou seja,caches de guildas, canais e funções sejam preenchidos e estejam disponíveis para uso interno.


        
const pathEvent = [ // solução para ler mais pastas
    path.join(__dirname, 'events'),
    __dirname
]
for (const pathAc of pathEvent) {
    const endFiles = fs.readdirSync(pathAc).filter(file => file.endsWith('.js'));
 for (const file of endFiles) {
    const files = path.join(pathAc, file);
     const event = require(files);
     if(file === 'index.js') continue;
     if (event.once) {
        if (event.name && event.execute) {
        client.once(event.name, (...args) => event.execute(...args)); // esse ... é operador rest que permite que a função aceite infinitos argumentos
    } else {
         client.on(event.name, (...args) => event.execute(...args));
        }
    }
 }
}


async function start(){
    await connectToMongoDB();
}


start();
client.login(token);

// feito com auxilio de ia

// Decidi modularizar o código por uma questão simples, além de evitar um index gigante conforme o crescimento do porgrama, também evito o consumo de "lixo" na memória, algo que é consumido de forma desnecessária, mostrando eficiencia.

// Como eu tinha bem definido a arquitetura que eu iria seguir e algum conhecimento no que eu estava fazendo, foi relativamente simples reorganizar o código, separando em escopos.

// Unica questão que vi foi a leitura de arquivos e separação de variáveis de estado, onde tive que avaliar melhor minha lógica.



