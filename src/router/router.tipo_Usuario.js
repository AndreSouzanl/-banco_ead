import express from 'express';
import {
  RetornaTipoUsuario,
  cadastrarTipoUsuario,
} from '../servico/servico_tipo_usuario.js';
import { validaTipoUsuario } from '../validacao/valida_tipo_usuario.js';


const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const resposta = await RetornaTipoUsuario();
    res.json(resposta);
  } catch (erro) {
    console.error("Erro ao buscar tipo Usuário:", erro); // log no servidor
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
});

router.post("/", async (req, res) => {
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
export default router;