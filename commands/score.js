var mysql = require('mysql2');
const { Client, Intents, SlashCommandBuilder } = require('discord.js');
var moment = require('moment');
var db = require('CreditScore.js');


module.exports = {
	data: new SlashCommandBuilder()
		.setName('score')
		.setDescription('Replies with your social credit score'),
	async execute(interaction) {
		await interaction.reply('Your score is ' + check_score(interaction.user.id));
	},
};
