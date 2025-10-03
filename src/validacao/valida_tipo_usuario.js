export function validaTipoUsuario(tipo, id_usuario) {
  if (!tipo || tipo.trim().length === 0) {
    return { status: false, mensagem: "O campo 'tipo' é obrigatório." };
  }

  if (tipo.length > 100) {
    return { status: false, mensagem: "O campo 'tipo' deve ter no máximo 100 caracteres." };
  }

  if (!id_usuario || isNaN(id_usuario)) {
    return { status: false, mensagem: "O campo 'id_usuario' é obrigatório e deve ser um número válido." };
  }

  return { status: true };
}
