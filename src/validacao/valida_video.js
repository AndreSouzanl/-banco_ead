// Função de validação
export function validarVideo({ descricao, url, id_categoria }) {
  // Verifica campos obrigatórios
  if (!descricao || !url || !id_categoria) {
    return { status: false, mensagem: "Todos os campos são obrigatórios." };
  }

  // Valida tipo e tamanho da descrição
  if (typeof descricao !== "string" || descricao.trim().length < 3) {
    return { status: false, mensagem: "A descrição deve ter pelo menos 3 caracteres." };
  }

  // Valida formato da URL
  const urlRegex = /^(https?:\/\/)[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;
  if (!urlRegex.test(url)) {
    return { status: false, mensagem: "URL inválida." };
  }
  return { status: true };
}