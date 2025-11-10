const { app, pool } = require('../server')
const bcrypt = require('bcrypt')

app.get('/entidades/:alias/consultar', async(req, res) => {

    let [data] = await pool.promise().execute(
        `SELECT ID_ENTIDADE, DS_ENTIDADE FROM ENTIDADES WHERE AL_ENTIDADE = ?`,
        [req.params.alias]
    )

    if(data.length == 0){
        res.send({
            sucesso: false,
            mensagem: "Entidade não encontrada! Verifique a URL."
        })
    }

    res.send({
        sucesso: true,
        ID_ENTIDADE: data[0].ID_ENTIDADE,
        DS_ENTIDADE: data[0].DS_ENTIDADE
    })
})

app.post('/entidades/:id_entidade/login', async(req, res) => {

    let { CD_USUARIO, SENHA_HASH } = req.body

    let [data] = await pool.promise().execute(
        `SELECT
            ID_USUARIO,
            NM_USUARIO,
            SENHA_HASH
        FROM USUARIOS
            WHERE ID_ENTIDADE = ? AND CD_USUARIO = ? AND SN_ATIVO = 1`,
        [req.params.id_entidade, CD_USUARIO]
    )

    if(data.length != 1){
        res.send({
            sucesso: false,
            mensagem: "Usuário não encontrado! Solicite um usuário ao seu administrador."
        })
        return
    }

    let check = await bcrypt.compare(SENHA_HASH, data[0].SENHA_HASH)

    if(!check){
        res.send({
            sucesso: false,
            mensagem: "Credênciais inválidas! Favor verifique as informações preenchidas."
        })
        return
    }

    res.send({
        sucesso: true,
        ID_USUARIO: data[0].ID_USUARIO,
        NM_USUARIO: data[0].NM_USUARIO
    })
})