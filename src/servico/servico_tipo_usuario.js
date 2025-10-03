import pool from "../conexao/conexao.js";

export async function RetornaTipoUsuario() {
  const conexao = await pool.getConnection();
  const resposta = await conexao.query(
    "SELECT tipo, id_usuario FROM tipo_usuario"
  );
  const tipoUsuario = resposta[0];
  conexao.release();
  return tipoUsuario;
}

export async function cadastrarTipoUsuario(tipo, id_usuario) {
  const conexao = await pool.getConnection();
  const resposta = await conexao.query(
    "INSERT INTO tipo_usuario(tipo, id_usuario) VALUES(?, ?)",
    [tipo, id_usuario]
  );
  conexao.release();
  console.log(resposta);
}
