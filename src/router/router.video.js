import express from "express";
import {
  RetornarVideos,
  cadastrarVideo,
} from "../servico/servico_video.js";
import { validarVideo } from "../validacao/valida_video.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const resposta = await RetornarVideos();
    res.json(resposta);
  } catch (erro) {
    console.error("Erro ao buscar videos:", erro);
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
});

router.post("/", async (req, res) => {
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

export default router;
