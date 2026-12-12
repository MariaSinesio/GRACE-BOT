<h2 align="center">Bot de gerenciamento interno do GRACE-USP (GRACEBOT)</h2>

**GRACE** é uma aplicação, bot de gerenciamento desenvolvido com Node.js para o Discord, seu principal intuito é oferecer funcionalidades que *auxiliem a equipe de maneira mais rápida e eficiente, diminuindo a necessidade de trabalho manual em atividades repetitivas*.
 Uma das principais e críticas necessidades observadas foi a tratativa de presença de monitoria semanal, coordenada através de cada monitor de maneira manual, suscetível a erros e inconsistências, levando a diversas verificações internas e, consequentemente, sobrecarregando-os. 
 Hoje, o gerenciamento dos canais de voz para monitoria do GRACE-ICMC-USP, tem um impacto considerável no controle de entrada e saída e sob o tempo que o perfil permaneceu durante o evento, sendo um indicador crucial para presença, engajamento de alunas e mentores, assim como métricas estatísticas feitas pelo GRACE.

Adicionalmente, hoje o GRACE esta caminhando para se tornar um bot mais complexo, possuindo ações de onboarding, FAQ, cargo automático e disparos de mensagens dentro de intervalos específicos.

## Estrutura de pastas

```
├── grace-bot/
│   ├── node_modules/
│   ├── src/
|   |   ├── fonts/
|   |      └── LeagleSpartan.ttf
│   │   ├── assets/
|   |      └── thumbnail.gif
|   |      └── background.png
|   |   ├── database/
|   |      ├── seeds/
|   |         └── challengeDoc.js
|   |      ├── services/
|   |         └── challengeService.js
|   |   ├── events/
|   |      └── userRole.js
|   |      └── canvas.js
|   |      └── challenge.js
|   |      └── channel.js
|   |      └── channelVoiceCount.js
|   |      └── faq.js
|   |      └── hello.js
|   |      └── ready.js
|   |      └── welcome.js
|   |   ├── jobs/
|   |      └── shooting.js
|   |   ├── utilities/
|   |      └── commands.js
|   | └── v0.js
|   | └── user.js
|   | └── commands.js
├── README.md
└── .gitignore
└── LICENSE
└── CONTRIBUTING.md
└── discloud.config
└── config.json
└── package.json 
└── .env
└── .env.example

```
## Lista de comandos

- ``!oi`` - Comando para verificar o bot
- ``!faq`` - Oferece informações importantes sobre o projeto, cursos, monitores e outros dados pertinentes.


### Funcionalidades

| Funcionalidades | Detalhes/Classes |
| :--- | :--- |
| oi | Comando que verifica o estado do bot e recebe contato da criadora em casos de dúvida, utiliza estrutura básica de envio de mensagem no caso de envio do comando  |
| Faq | Comando que utiliza estrutura de ``EmbedBuilder`` para um corpo de texto mais rico em detalhes |
| Contabilidade de frequência | Utilize ``Events.VoiceStateUpdate`` estabelece controle e conectividade com o bot através de estados que podem ser detectados quando um usuário entra ou sai, possibilitando o rastreio. Através de lógica, é possivel calcular o tempo de permanencia do usuário no canal de voz. Utiliza ``EmbedBuilder`` para fornecer mais detalhes no log que é disparado quando o usuário sai. |
| Boas vindas | Mensagem de boas vindas disparada quando um membro entra na comunidade, sendo possível com ``Events.GuildMemberAdd`` e ``EmbedBuilder`` para construção da mensagem de onboarding e o uso do ```canvas``` para gerar uma imagem personalidade de boas vindas. |
| Cargo Automático | Funcionalidade que automaticamente, na entrada de um novo usuário, atribui o cargo dito. |

## Futuras funcionalidades

- [] Desafios 
</br>
- Funcionalidade que dispara um desafio diário as participante do curso, encorajando-as a ir além do que é proposto pelos cursos.

- [] Ranking de engajamento
</br>
- Comando de ranking para verificar a classificação semanal expressa pela quantidade de tempo nos canais de voz, em ordem descrescente. 

## Pré Requisitos

- Node.js (*Versão 16.x ou superior*)
- npm 
- Conta Discord com permissões de **desenvolvedor**
## Setup 

1. **Clone o repositório** 

```
git clone https://github.com/MariaSinesio/GRACEBOT.git
cd repo
```

2. **Instale as dependências**

```
npm install
```

3. **Configure as variáveis de ambiente**

- Dentro de um .env, armazene tokens e dados sensíveis. (*Use o .env.example como base*)
- Adicione as chaves necessárias, isso pode incluir `token`, `client_id`, `guild_id` (*Recomendável separar entre config.json e .env*).

4. **Rode localmente**

Para rodar em modo de desenvolvimento: 

```
npm run dev
```
ou
```
node app.js
```

*É preciso explicitar que essa aplicação é de uso interno, adapte conforme a necessidade*

## Configuração dos canais

Para que o bot funcione corretamente em múltiplos servidores, ele depende de uma estrutura específica definida no arquivo config.json, .env e da existência de canais com nomes exatos nos servidores do Discord, como dito anteriormente. 

Sendo assim, é necessário que tenha: 

``log`` -	**Canal onde o bot enviará registros de tempo de voz e entradas.**	

`` Welcome `` - **Destinado à recepção de novos membros com o Embed e Canva.**

### Importante

O bot precisa de permissões explícitas nele, como:

- **Ver Canal:** Para detectar eventos e membros.

- **Enviar Mensagens:** Para postar os registros.

- **Anexar Arquivos:** Fundamental para o envio do thumbnail.gif de boas-vindas.

- **Inserir Links:** Necessário para que os EmbedBuilder apareçam com formatação.

## Deploy

Atualmente utilizamos o [Discloud](https://discloud.com/) para hospedar a aplicação.

## Licença 

Esse repositório utiliza uma licença MIT. 
