const { app, pool, msg } = require('../server')

app.get('/credores/:id_entidade/codigo', async(req, res) => {

    let [data] = await pool.promise().execute(
        `SELECT
            COALESCE(MAX(CD_CREDOR), 0) +1 AS CD_CREDOR
        FROM CREDORES
            WHERE ID_ENTIDADE = ?`,
        [req.params.id_entidade]
    )

    res.send(data)
})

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
            `CALL INSERT_CREDOR(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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