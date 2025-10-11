import express from 'express';
import {
  RetornarCategorias,
  cadastrarCategoria,
} from "../servico/servico_categoria.js";
import { validaCategoria } from "../validacao/valida_categoria.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const resposta = await RetornarCategorias();
    res.json(resposta);
  } catch (erro) {
    console.error("Erro ao buscar categoria:", erro); // log no servidor
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
});

router.post("/", async (req, res) => {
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

export default router;