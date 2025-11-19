require("dotenv").config({ path: "variaveis.env" });
const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql2");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "../public")));

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: "cadastro_db",
});

connection.connect((erro) => {
  if (erro) {
    console.log("erro ao conectar ao banco de dados:", erro);
  } else {
    console.log("conexão bem sucedida ao mysql!");
  }
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../index.html"));
});

app.post("/cadastrar", (req, res) => {
  const { nome, email, senha, data_nascimento } = req.body;

  const sql =
    "INSERT INTO cadastro (nome, email, senha, data_nascimento) VALUES (?, ?, ?, ?)";
  connection.query(
    sql,
    [nome, email, senha, data_nascimento],
    (erro, resultado) => {
      if (erro) {
        console.error("Erro ao inserir dados:", erro);
        res.status(500).send("Erro ao cadastrar");
      } else {
        res.send("Usuário cadastrado com sucesso!");
      }
    }
  );
});

app.post("/entrar", (req, res) => {
  const { email, senha } = req.body;

  const sql = "SELECT * FROM cadastro WHERE email = ? AND senha = ?";
  connection.query(sql, [email, senha], (erro, resultados) => {
    if (erro) {
      console.error("Erro ao verificar login:", erro);
      res.status(500).send("Erro no servidor");
    } else if (resultados.length > 0) {
      res.send("Login realizado com sucesso!");
    } else {
      res.status(401).send("Email ou senha incorretos");
    }
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Servidor rodande em: http://localhost:${process.env.PORT}`);
});

//CRUD

app.get("/usuarios", (req, res) => {
  connection.query("SELECT * FROM cadastro", (erro, resultados) => {
    if (erro){ return res.status(500).send("Erro ao listar: " + erro.sqlMessage);
    }
    res.json(resultados);
  });
});

app.put("/usuarios/:id", (req, res) => {
  const { id } = req.params;
  const { nome, email, senha, data_nascimento } = req.body;
  const sql = "UPDATE cadastro SET nome=?, email=?, senha=?, data_nascimento=? WHERE id=?";
  connection.query(sql, [nome, email, senha, data_nascimento, id], (erro) => {
    if (erro) return res.status(500).send("Erro ao atualizar: " + erro.sqlMessage);
    res.send("Usuário atualizado com sucesso!");
  });
});

app.delete("/usuarios/:id", (req, res) => {
  const { id } = req.params;
  connection.query("DELETE FROM cadastro WHERE id=?", [id], (erro) => {
    if (erro) return res.status(500).send("Erro ao excluir: " + erro.sqlMessage);
    res.send("Usuário excluído com sucesso!");
  });
});

app.get("/crud", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/crud.html"));
});