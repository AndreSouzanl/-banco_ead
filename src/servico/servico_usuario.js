import pool from "../conexao/conexao.js";
import bcrypt from "bcryptjs";
import { cadastrarTipoUsuario } from "./servico_tipo_usuario.js";

export async function RetornarUsuario() {
  const conexao = await pool.getConnection();

  const resposta = await conexao.query("SELECT nome, email FROM usuarios");
  const usuarios = resposta[0];
  conexao.release();
  return usuarios;
}

export async function cadastrarUsuario(nome, email, senha, tipo) {
  const conexao = await pool.getConnection();

  const senha_hash = await bcrypt.hash(senha, 6);

  const [ resposta ] = await conexao.query(
    "INSERT INTO usuarios(nome, email, senha) VALUES(?, ?, ?)",
    [nome, email, senha_hash]
  );

  //pega o id do usuario cadastrado
  const id_usuario = resposta.insertId;
  
  //  Cadastrar tipo do usuário na tabela tipo_usuario
   await cadastrarTipoUsuario(tipo, id_usuario);
  conexao.release();
  console.log(resposta);
}
