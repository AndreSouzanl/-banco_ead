import express from "express";
import cors from "cors";

import { RetornarUsuario, cadastrarUsuario } from "../src/servico/servico_usuario.js";
import { validaUsuario } from "../src/validacao/valida_usuario.js";

const app = express();
app.use(express.json());
app.use(cors());

app.get("/usuarios", async (req, res) => {
  try {
    const resposta = await RetornarUsuario();
    res.json(resposta);
  } catch (erro) {
    console.error("Erro ao buscar usuários:", erro); // log no servidor
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
});

app.post("/usuarios", async (req, res) => {
  const { nome, email, senha } = req.body;

  const usuarioValido = validaUsuario(nome, email, senha);

  if (usuarioValido.status) {
    await cadastrarUsuario(nome, email, senha);
    res.status(204).end();
  } else {
    res.status(400).json({ mensagem: usuarioValido.mensagem });
  }
});

app.listen(9000, () => {
  const data = new Date();
  console.log("servidor rodando na porta 9000" + data);
});
