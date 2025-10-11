import express from "express";
import cors from "cors";

import rotaUsuarios from "./router/router.usuario.js";
import rotaTipoUsuario from "./router/router.tipo_Usuario.js";
import rotaCategoria from "./router/router.categorias.js";
import rotaVideo from "./router/router.video.js";
import rotaAutenticacao from "./router/router.autenticacao.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/usuarios", rotaUsuarios);
app.use("/tipos", rotaTipoUsuario);
app.use("/categorias", rotaCategoria);
app.use("/videos", rotaVideo);
app.use("/login", rotaAutenticacao);

app.listen(9000, () => {
  const data = new Date();
  console.log("servidor rodando na porta 9000" + data);
});


