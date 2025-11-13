const { app, pool, msg } = require('../server')

app.post('/credores/:id_entidade/incluir', async(req, res) =>{

    let {
        CD_CREDOR	,
        NM_CREDOR	,
        TP_CREDOR	,
        CADASTRO	,
        CONTATO		,
        EMAIL		,
        UF_CREDOR	,
        CIDADE		,
        ENDERECO	,
    } = req.body

    try{

        let [data] = await pool.promise().execute(
            `CALL INSERT_CREDOR(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
            [
                req.params.id_entidade, CD_CREDOR, NM_CREDOR, TP_CREDOR,
                CADASTRO, CONTATO, EMAIL, UF_CREDOR, CIDADE, ENDERECO
            ]
        )

        res.send({
            sucesso: true,
            mensagem: msg.incluir
        })
        
    }
    catch(err){
        console.log(err)
        res.send({
            sucesso: false,
            mensagem: msg.falha
        })
    }
})