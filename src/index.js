import express from "express";
import cors from "cors";

import {
  RetornarUsuario,
  cadastrarUsuario,
} from "../src/servico/servico_usuario.js";
import {
  RetornaTipoUsuario,
  cadastrarTipoUsuario,
} from "../src/servico/servico_tipo_usuario.js";
import { validaUsuario } from "../src/validacao/valida_usuario.js";
import { validaTipoUsuario } from "../src/validacao/valida_tipo_usuario.js";

import {
  RetornarCategorias,
  cadastrarCategoria,
} from "../src/servico/servico_categoria.js";
import { validaCategoria } from "../src/validacao/valida_categoria.js";

import {
  RetornarVideos,
  cadastrarVideo,
} from "../src/servico/servico_video.js";
import { validarVideo } from "../src/validacao/valida_video.js";
import { ValidaDadosAutenticacao } from "../src/validacao/valida_autenticacao.js";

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

app.get("/tipos", async (req, res) => {
  try {
    const resposta = await RetornaTipoUsuario();
    res.json(resposta);
  } catch (erro) {
    console.error("Erro ao buscar tipo Usuário:", erro); // log no servidor
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
});

app.post("/tipos", async (req, res) => {
  const { tipo, id_usuario } = req.body;

  const validacao = validaTipoUsuario(tipo, id_usuario);

  if (!validacao.status) {
    return res.status(400).json({ mensagem: validacao.mensagem });
  }

  try {
    await cadastrarTipoUsuario(tipo, id_usuario);
    res
      .status(204)
      .json({ mensagem: "Tipo de usuário cadastrado com sucesso!" });
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao cadastrar tipo de usuário" });
  }
});

app.get("/categorias", async (req, res) => {
  try {
    const resposta = await RetornarCategorias();
    res.json(resposta);
  } catch (erro) {
    console.error("Erro ao buscar categoria:", erro); // log no servidor
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
});

app.post("/categoria", async (req, res) => {
  const { descricao } = req.body;

  const validacao = validaCategoria(descricao);

  if (!validacao.status) {
    return res.status(400).json({ mensagem: validacao.mensagem });
  }

  try {
    await cadastrarCategoria(descricao);
    res.status(204).json({ mensagem: "Categoria cadastrada com sucesso!" });
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao cadastrar a descricao" });
  }
});

app.get("/videos", async (req, res) => {
  try {
    const resposta = await RetornarVideos();
    res.json(resposta);
  } catch (erro) {
    console.error("Erro ao buscar videos:", erro);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
});

app.post("/videos", async (req, res) => {
  const { descricao, url, id_categoria } = req.body;

  const validacao = validarVideo({ descricao, url, id_categoria });
  if (!validacao.status) {
    return res.status(400).json({ mensagem: validacao.mensagem });
  }
  try {
    await cadastrarVideo(descricao, url, id_categoria);
    res.status(204).json({ mensagem: "Video cadastrado com sucesso!" });
  } catch (erro) {
    res.status(500).json({ mensagem: "Erro ao cadastrar a descricao" });
  }
});

app.post("/login", async (req, res) => {
  const { email, senha } = req.body;
  const validacao = await ValidaDadosAutenticacao(email, senha);

  if (!validacao.status) {
    return res.status(401).json(validacao);
  }

  res.json({
    mensagem: "Login realizado com sucesso!",
    usuario: validacao.usuario,
  });
});

app.listen(9000, () => {
  const data = new Date();
  console.log("servidor rodando na porta 9000" + data);
});
