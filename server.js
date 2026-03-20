const express = require("express");
const jwt = require("jsonwebtoken");
const axios = require("axios");
const cors = require("cors");


const app = express();

app.use(cors());
app.use(express.json());
const SECRET = "segredo123";

const usuarios = [];
const agendamentos = [];

app.get("/", (req, res) => {
  res.send("Servidor rodando 🚀");
});

app.get("/cadastro", (req, res) => {
  res.send("Tá funcionando 😄");
});

app.post("/cadastro", (req, res) => {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({
      mensagem: "Preencha todos os campos"
    });
  }
  const novoUsuario = { nome, email, senha };
  usuarios.push(novoUsuario);

  return res.status(201).json({
    mensagem: "Usuário cadastrado com sucesso",
    usuario: novoUsuario
  });
});

app.get("/cep/:cep", async (req, res) => {
  try {
    const response = await axios.get(
  `https://viacep.com.br/ws/${req.params.cep}/json/`
);

    return res.json(response.data);
  } catch (error) {
    return res.status(500).json({ erro: "Erro ao buscar CEP" });
  }
});

app.post("/login", (req, res) => {
  const { email, senha } = req.body;

  const usuario = usuarios.find(
    (u) => u.email === email && u.senha === senha
  );

  if (!usuario) {
    return res.status(401).json({
      mensagem: "Email ou senha inválidos"
    });
  }

  const token = jwt.sign(
    { email: usuario.email },
    SECRET,
    { expiresIn: "1h" }
  );

  return res.json({
    mensagem: "Login realizado com sucesso",
    token
  });
});

function verificarToken(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({ mensagem: "Token não fornecido" });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ mensagem: "Token inválido" });
    }

    req.usuario = decoded;
    next();
  });
}

app.post("/agendar", verificarToken, (req, res) => {
  const { nome, data, hora } = req.body;

  const existe = agendamentos.find(
    (a) => a.data === data && a.hora === hora
  );

  if (existe) {
    return res.status(400).json({
      mensagem: "Horário já ocupado"
    });
  }

  const novo = { nome, data, hora };
  agendamentos.push(novo);

  return res.json({
    mensagem: "Agendamento realizado",
    agendamento: novo
  });
});


app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});