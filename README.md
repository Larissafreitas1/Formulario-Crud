#  Projeto – Formulário de Cadastro (Node.js + Express + MySQL)

Esse projeto apresenta uma aplicação Full Stack composta por uma página de formulário de cadastro desenvolvida em HTML5 e CSS3, e um servidor backend em Node.js com Express conectado a um banco de dados MySQL.  
O sistema realiza as operações básicas de CRUD (inclusão, consulta, alteração e exclusão) dos dados inseridos pelo usuário.

---

## Estrutura do Projeto

📂 Projeto-Cadastro
├── 📁 frontend
│ ├── index.html
│ ├── style.css
│
├── 📁 backend
│ ├── package-lock.json
│ ├── package.json
│
├── 📁 database
│ └── script.sql
│
└── README.md


---

## Requisitos para execução

Antes de iniciar, verifique se possui instalado:

- Node.js (versão LTS recomendada)  
- npm (instalado automaticamente com o Node.js)  
- MySQL e MySQL Workbench

---

Passo a passo de instalação e execução

1- Criação do projeto Node.js
1. Abra o terminal na pasta backend do projeto.  
2. Execute o comando para criar o arquivo `package.json`:
   ```bash
   npm init -y

2- Instalação das dependências

No terminal, ainda na pasta backend, execute:

npm install express mysql2 body-parser

Esses pacotes permitem que o servidor funcione e se conecte ao banco de dados.

3- Configuração do banco de dados MySQL

    Abra o MySQL Workbench.

    Crie um banco de dados para o projeto:

CREATE DATABASE cadastro_usuarios;

Crie a tabela principal utilizando o script SQL:

    USE cadastro_usuarios;

    CREATE TABLE usuarios (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nome VARCHAR(100),
      email VARCHAR(100),
      telefone VARCHAR(20),
      data_nascimento DATE
    );

    No arquivo conexao.js, configure os dados de acesso ao seu banco (usuário, senha e nome do banco).

4- Execução do servidor

    No terminal, execute:

node app.js

Se preferir, pode usar o nodemon (caso instalado):

npx nodemon app.js

O servidor será iniciado e poderá ser acessado no navegador em:

    http://localhost:3000

5- Teste do formulário

    Abra o arquivo index.html localizado na pasta frontend.

    Preencha o formulário e envie.

    Os dados serão enviados ao backend e armazenados no banco de dados MySQL.

    É possível consultar, editar e excluir os registros através das rotas configuradas no servidor.


 Funcionalidades principais

    Inclusão de novos cadastros

    Consulta de dados existentes

    Alteração de informações

    Exclusão de registros
