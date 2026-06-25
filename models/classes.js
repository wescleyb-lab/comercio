const mysql = require("mysql2");

const conexao = mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "alunolab",
    database: "comercio"
});

class Cliente {
    constructor(id_cliente, nome_cliente, cpf, email, telefone, rua, bairro, cidade, data_nascimento) {
        this.id_cliente = id_cliente;
        this.nome_cliente = nome_cliente;
        this.cpf = cpf;
        this.email = email;
        this.telefone = telefone;
        this.rua = rua;
        this.bairro = bairro;
        this.cidade = cidade;
        this.data_nascimento = data_nascimento;
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO clientes (id_cliente, nome_cliente, cpf, email, telefone, rua, bairro, cidade, data_nascimento)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [this.id_cliente, this.nome_cliente, this.cpf, this.email, this.telefone, this.rua, this.bairro, this.cidade, this.data_nascimentoe], callback);
    }
}

class Vendedor {
    constructor(id_vendedor, nome_vendedor, cpf, email, telefone, matricula, setor, comissao) {
        this.id_vendedor = id_vendedor;
        this.nome_vendedor = nome_vendedor;
        this.cpf = cpf;
        this.email = email;
        this.telefone = telefone;
        this.matricula = matricula;
        this.setor = setor;
        this.comissao = comissao;
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO vendedores (id_vendedor, nome_vendedor, cpf, email, telefone, matricula, setor, comissao)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [this.id_vendedor, this.nome_vendedor, this.cpf, this.email, this.telefone, this.matricula, this.setor, this.comissao], callback);
    }
}

class Produto {
    constructor(id_produto, nome_produto, descricao, preco, qtd_estoque, categoria) {
        this.id_produto = id_produto;
        this.nome_produto = nome_produto;
        this.descricao = descricao;
        this.preco = preco;
        this.qtd_estoque = qtd_estoque;
        this.categoria = categoria;
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO produtos (id_produto, nome_produto, descricao, preco, qtd_estoque, categoria)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [this.id_produto, this.nome_produto, this.descricao, this.preco, this.qtd_estoque, this.categoria,], callback);
    }
}

class Venda {
    constructor(id_venda, id_cliente, id_vendedor, id_produto, qtd_vendida, data_venda, valor_total) {
        this.id_venda = id_venda;
        this.id_cliente = id_cliente;
        this.id_vendedor = id_vendedor;
        this.id_produto = id_produto;
        this.qtd_vendida = qtd_vendida;
        this.data_venda = data_venda;
        this.valor_total = valor_total;
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO vendas (id_venda, id_cliente, id_vendedor, id_produto, qtd_vendida, data_venda, valor_total)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [this.id_venda, this.id_cliente, this.id_vendedor, this.id_produto, this.qtd_vendida, this.data_venda, this.valor_total], callback);
    }
}

module.exports = {
    Cliente,
    Vendedor,
    Produto,
    Venda
};