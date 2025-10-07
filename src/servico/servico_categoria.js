import pool from "../conexao/conexao.js";

export async function RetornarCategorias() {
  const conexao = await pool.getConnection();

  const resposta = await conexao.query("SELECT categoria FROM categorias");
  const categorias = resposta[0];
  conexao.release();
  return categorias;
}

export async function cadastrarCategoria(descricao) {
  const conexao = await pool.getConnection();

  const resposta = await conexao.query(
    "INSERT INTO categoria(descricao) VALUES(?)",
    [descricao]
  );
  conexao.release();
  console.log(resposta);
}
