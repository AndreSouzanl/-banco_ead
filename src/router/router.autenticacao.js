import express from 'express';

import { ValidaDadosAutenticacao } from "../validacao/valida_autenticacao.js";

const router = express.Router();

router.post("/", async (req, res) => {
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

export default router;