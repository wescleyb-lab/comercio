
CREATE TABLE clientes (
    id_cliente INT PRIMARY KEY AUTO_INCREMENT,
    nome_cliente VARCHAR(30) NOT NULL,
    cpf VARCHAR(14) NOT NULL,
    email VARCHAR(30),
    telefone VARCHAR(15),
    rua VARCHAR(15),
    bairro VARCHAR(15),
    cidade VARCHAR(15),
    data_nascimento DATE

);

CREATE TABLE vendedores (
    id_vendedor INT AUTO_INCREMENT PRIMARY KEY,
    nome_vendedor INT (30) NOT NULL,
    cpf VARCHAR(14) NOT NULL,
    email VARCHAR(30),
    telefone VARCHAR(15),
    matricula VARCHAR(15) NOT NULL,
    setor VARCHAR(30),
    comissao FLOAT(15)

);

CREATE TABLE produtos (
     id_produto INT AUTO_INCREMENT PRIMARY KEY,
    nome_produto VARCHAR(30),
    descricao VARCHAR(100),
    preco FLOAT(15),
    qtd_estoque INT,
    categotia VARCHAR(30)

);

CREATE TABLE vendas (
   id_venda INT AUTO_INCREMENT PRIMARY KEY,
   id_cliente INT,
    id_vendedor INT,
   id_produto INT,
    qtd_vendida INT,
    data_venda DATE,
    valor_total FLOAT(15),
    
     FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente),
     FOREIGN KEY (id_vendedor) REFERENCES vendedores(id_vendedor),
     FOREIGN KEY (id_produto) REFERENCES produtos(id_produto)
    
    );