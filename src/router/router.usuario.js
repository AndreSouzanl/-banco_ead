
import express from 'express';
import { RetornarUsuario,  cadastrarUsuario} from '../servico/servico_usuario.js'
import { validaUsuario} from '../validacao/valida_usuario.js';


const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const resposta = await RetornarUsuario();
    res.json(resposta);
  } catch (erro) {
    console.error("Erro ao buscar usuários:", erro); // log no servidor
    res.status(500).json({ mensagem: "Erro interno do servidor" });
  }
});

router.post("/", async (req, res) => {
  const { nome, email, senha, tipo } = req.body;

  const usuarioValido = validaUsuario(nome, email, senha);

  if (usuarioValido.status) {
    await cadastrarUsuario(nome, email, senha, tipo);
    res.status(204).end();
  } else {
    res.status(400).json({ mensagem: usuarioValido.mensagem });
  }
});
export default router;

