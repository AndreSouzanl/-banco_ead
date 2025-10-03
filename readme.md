import pool from "../conexao/conexao.js";

// Retorna todos os tipos de usuário
export async function retornarTipos() {
  const conexao = await pool.getConnection();
  const [linhas] = await conexao.query("SELECT * FROM tipo_usuario");
  conexao.release();
  return linhas;
}

// Retorna tipos de um usuário específico
export async function retornarTiposPorUsuario(idUsuario) {
  const conexao = await pool.getConnection();
  const [linhas] = await conexao.query(
    "SELECT * FROM tipo_usuario WHERE id_usuario = ?",
    [idUsuario]
  );
  conexao.release();
  return linhas;
}

// Cadastrar novo tipo de usuário
export async function cadastrarTipo(tipo, idUsuario) {
  const conexao = await pool.getConnection();
  await conexao.query(
    "INSERT INTO tipo_usuario (tipo, id_usuario) VALUES (?, ?)",
    [tipo, idUsuario]
  );
  conexao.release();
}

// Atualizar tipo de usuário
export async function atualizarTipo(id, tipo) {
  const conexao = await pool.getConnection();
  await conexao.query(
    "UPDATE tipo_usuario SET tipo = ? WHERE id = ?",
    [tipo, id]
  );
  conexao.release();
}

// Remover tipo de usuário
export async function deletarTipo(id) {
  const conexao = await pool.getConnection();
  await conexao.query("DELETE FROM tipo_usuario WHERE id = ?", [id]);
  conexao.release();
}
