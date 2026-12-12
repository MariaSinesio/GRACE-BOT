const cron = require('node-cron');

//  # ┌────────────── second (optional)
//  # │ ┌──────────── minute
//  # │ │ ┌────────── hour
//  # │ │ │ ┌──────── day of month
//  # │ │ │ │ ┌────── month
//  # │ │ │ │ │ ┌──── day of week
//  # │ │ │ │ │ │
//  # * * * * * *

// ação de disparo desafio  

 async function scheduleChallenge(){
    cron.schedule('30 12 * Sep,Oct,Nov,Dec 1-5', () => {
        console.log('Rodando...');
    }, {
        timezone: "America/Sao_Paulo"
    })
    
}

