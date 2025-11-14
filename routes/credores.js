const { app, pool, msg } = require('../server')

app.get('/credores/:id_entidade/datagrid', async(req, res) => {

    let [data] = await pool.promise().execute(
        `SELECT * FROM GRID_CREDORES WHERE ID_ENTIDADE = ?`,
        [req.params.id_entidade]
    )

    res.send(data)
})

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

app.get('/credores/:id_credor/consultar', async(req, res) => {

    let [data] = await pool.promise().execute(
        `SELECT *, LPAD(CD_CREDOR, 4,'0') AS CD_CREDOR FROM CREDORES WHERE ID_CREDOR = ?`,
        [req.params.id_credor]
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
        OBSERVACOES ,
        SN_ATIVO    ,
    } = req.body

    if((TP_CREDOR == 'F' && CADASTRO.length != 11) || (TP_CREDOR == 'J' && CADASTRO.length != 14)){
        res.send({
            sucesso: false,
            mensagem: "CPF/CNPJ inválido para o Tipo de Credor"
        })
        return
    }

    try{

        let [data] = await pool.promise().execute(
            `CALL INSERT_CREDOR(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                req.params.id_entidade, CD_CREDOR, NM_CREDOR, TP_CREDOR, CADASTRO,
                CONTATO, EMAIL, UF_CREDOR, CIDADE, ENDERECO, OBSERVACOES, SN_ATIVO
            ]
        )

        res.send({
            sucesso: true,
            mensagem: msg.incluir
        })
        
    }
    catch(err){
        if(err.code == 'ER_DUP_ENTRY'){
            let match = err.sqlMessage.match(/for key '([^']+)'/)
            let split = match[1].split('.')

            res.send({
                sucesso: false,
                mensagem: msg.duplicado + split[1]
            })
            return
        }

        console.log(err)
        res.send({
            sucesso: false,
            mensagem: msg.falha
        })
    }
})

app.put('/credores/:id_credor/alterar', async(req, res) => {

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
        OBSERVACOES ,
        SN_ATIVO    ,
    } = req.body

    if((TP_CREDOR == 'F' && CADASTRO.length != 11) || (TP_CREDOR == 'J' && CADASTRO.length != 14)){
        res.send({
            sucesso: false,
            mensagem: "CPF/CNPJ inválido para o Tipo de Credor"
        })
        return
    }

    try{

        let [data] = await pool.promise().execute(
            `CALL UPDATE_CREDOR(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                req.params.id_credor, CD_CREDOR, NM_CREDOR, TP_CREDOR, CADASTRO,
                CONTATO, EMAIL, UF_CREDOR, CIDADE, ENDERECO, OBSERVACOES, SN_ATIVO
            ]
        )

        res.send({
            sucesso: true,
            mensagem: msg.alterar
        })
        
    }
    catch(err){
        if(err.code == 'ER_DUP_ENTRY'){
            let match = err.sqlMessage.match(/for key '([^']+)'/)
            let split = match[1].split('.')

            res.send({
                sucesso: false,
                mensagem: msg.duplicado + split[1]
            })
            return
        }

        console.log(err)
        res.send({
            sucesso: false,
            mensagem: msg.falha
        })
    }
})

app.delete('/credores/:id_credor/excluir', async(req, res) => {

    try{
        let [data] = await pool.promise().execute(
            `DELETE FROM CREDORES WHERE ID_CREDOR = ?`,
            [req.params.id_credor]
        )

        if(data.affectedRows > 0){
            res.send({
                sucesso: true,
                mensagem: msg.excluir
            })
            return
        }
    }
    catch(err){
        console.log(err)
        res.send({
            sucesso: false,
            mensagem: msg.falha
        })
    }
})