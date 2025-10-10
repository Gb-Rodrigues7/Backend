const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')

const app = express()

//Conectar no bando Mongo

mongoose.connect('mongodb+srv://GabrielRodrigues:0kKvt7gtGDXVjAuq@cluster0.m3hwusc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
.then(() => {
    console.log("Conectando ao MongoDB")
})
.catch(err => {
    console.log("Erro ao conectar no banco MongoDB: ", err)
})

app.listen(3000, () => {
    console.log("Aplicação rodando em http://localhost:3000")
})