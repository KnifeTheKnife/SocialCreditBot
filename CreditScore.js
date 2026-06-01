var mysql = require('mysql');
const { Client, Intents} = require('discord.js');
var moment = require('moment');
const fs = require('node:fs');
const path = require('node:path');
const client = new Client({
    intents: [Intents.FLAGS.GUILDS, Intents.FLAGS.GUILD_MESSAGES, Intents.FLAGS.GUILD_MESSAGE_REACTIONS],
    partials: ['MESSAGE', 'CHANNEL', 'REACTION'],
});

var con = mysql.createPool({
  host: "localhost",
  user: "root",
  database: "Scores"
  //password: "LinusGamink"
});

    //TODO: Add slash/prefix command for check_score.
var msg;
var user_id;

function add_score(user_id){
  con.query(`update users set users.scs = users.scs +1 where users.id=${user_id}`, function (err, result) {
    console.log(result.affectedRows + ` record(s) updated for ${user_id}`);
  });
};



function sub_score(user_id){
  con.query(`update users set users.scs = users.scs -1 where users.id=${user_id}`, function (err, result) {
   console.log(result.affectedRows + ` record(s) updated for ${user_id}`);
  });
}

function time(){
    return moment().format('yyyy-MM-DD:HH:mm:ss');

}

function check_score(user_id){
    con.query(`SELECT scs FROM users WHERE users.id=${user_id}`, function (error, result, fields) {
        if (error) throw error;
   console.log('[' +time()+']: '+`${user_id}'s Social credit score is: `+ result[0].scs);
   return result[0].scs;
  });
}

function log(msg){
    fs.appendFileSync('log.txt', `${msg}\n`);
}

       //Connect to discord
client.on('ready', () => {
    console.log(`${client.user.tag} is online`)
    log('['+ time()+ ']: '+ `${client.user.tag} is online`)
});

        //Reaction collector
client.on('messageReactionAdd', async (reaction, user) => {
    if (reaction.message.partial) {
        try {
            await reaction.message.fetch();
        } catch (error) {
            console.error('Something went wrong when fetching the message: ', error);
            }
    }

        //check for self reactions
    if (user.id === reaction.message.author.id){
        console.log('['+time()+']: '+`${user.username} reacted to their own message`);
        log('['+time()+']: '+`${user.username} reacted to their own message`);
        sub_score(reaction.message.author.id);
    }else {

if (reaction.emoji.name ==='🟦'){
    console.log('['+ time()+ ']: '+`${user.username} added blue_square to ${reaction.message.author.username}'s message`);
    log('['+time()+']: '+`${user.username} added blue_square to ${reaction.message.author.username}'s message`);
        add_score(reaction.message.author.id);
        } else {
       
        //red square
if (reaction.emoji.name ==='🟥' ) {
    console.log('[' +time()+']: '+ `${user.username} added red_square to ${reaction.message.author.username}'s message`);
    log('['+time()+']: '+`${user.username} added red_square to ${reaction.message.author.username}'s message`);
    sub_score(reaction.message.author.id);
    //reaction.message.author.id.timeout(60 * 1000);
        }
    }
}
});
    //removing reactions
 client.on('messageReactionRemove', async (reaction, user) => {
    if (reaction.message.partial) {
        try {
            await reaction.message.fetch();
        } catch (error) {
            console.error('Something went wrong when fetching the message: ', error);
        }
    }
if (reaction.message.author.username !== user.username){
        //blue square
   if (reaction.emoji.name ==='🟦') {
            console.log('['+time()+']: '+ `${user.username} removed blue_square on ${reaction.message.author.username}'s message`);
            log('['+time()+']: '+`${user.username} removed blue_square on ${reaction.message.author.username}'s message`);
            sub_score(reaction.message.author.id);
        }
        //red square
    if(reaction.emoji.name ==='🟥'){
            console.log('['+time()+']: '+ `${user.username} removed red_square on ${reaction.message.author.username}'s message`);
            log('['+time()+']: '+`${user.username} removed red_square on ${reaction.message.author.username}'s message`);
            add_score(reaction.message.author.id);
    }
} else {
        console.log('['+time()+']: '+ `${user.username} removed blue_square on their own message`);
        log('['+time()+']: '+`${user.username} removed blue_square on their own message`);
        if (reaction.emoji.name ==='🟥' ) {
    add_score(reaction.message.author.id);
        } else if (reaction.emoji.name ==='🟦') {
    remove_score(reaction.message.author.id);
        }
    }
});

