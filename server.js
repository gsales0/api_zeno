require('dotenv').config()


// Função de Autenticação do Token:
const auth = function(req, res, next){

    if(req.headers.token && req.headers.token == process.env.TOKEN){
        next()
        return
    }

    res.status(401).send({
        sucesso: false,
        mensagem: "Não autorizado!"
    })
}

// Servidor Express:
const express = require('express')
const cors = require('cors')
const http = require('http')

const app = express()

app.use(cors({origin: "*"}))
app.use(express.json())
app.use(auth)

const server = http.createServer(app)

server.listen(process.env.PORT, (err) => {
    if(err) throw err
    console.log("Servidor Express Live!! Porta:", process.env.PORT)
})

// Conexão com Banco de Dados:
const mysql = require('mysql2')

const pool = mysql.createPool({
    host: process.env.DBHOST        ,
    port: process.env.DBPORT        ,
    user: process.env.DBUSER        ,
    password: process.env.DBPASS    ,
    database: process.env.DBDATA
})

pool.getConnection((err, con) => {
    if(err) throw err
    console.log("Conectado com Banco de Dados!! Database:", process.env.DBDATA)
    con.release()
});

// Mensagens padrão:
const msg = {
    incluir: "Registro salvo com sucesso!"      ,
    alterar: "Registro alterado com sucesso!"   ,
    excluir: "Registro excluido com sucesso!"   ,
    falha: "Erro inesperado! Favor contate-nos.",
    duplicado: "Campo Duplicado: "              ,
    cliente: ""
}

// Exporta os módulos:
module.exports = {
    app: app,
    pool: pool,
    msg: msg
}