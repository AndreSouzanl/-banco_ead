import pool from "../conexao/conexao.js";

export async function RetornarVideos() {
  const conexao = await pool.getConnection();

  const resposta = await conexao.query("SELECT * FROM video");
  const videos = resposta[0];
  conexao.release();
  return videos;
}

export async function cadastrarVideo(descricao, url, id_categoria) {
  const conexao = await pool.getConnection();

  const resposta = await conexao.query("INSERT INTO video(descricao, url, id_categoria) VALUES(?,?,?)", [descricao, url, id_categoria])

  conexao.release();
  console.log(resposta);
}
