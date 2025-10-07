export function validaCategoria(categoria) {
  if (typeof categoria !== "string" || categoria.trim().length === 0) {
    return { status: false, mensagem: "O campo 'categoria' é obrigatório." };
  }

  if (categoria.length > 100) {
    return {
      status: false,
      mensagem: "O campo 'categoria' deve ter no máximo 100 caracteres.",
    };
  }

  // Regex: permite letras, acentos, espaços, hífen e apóstrofo
  const regexCategoria = /^(?=.*[A-Za-zÀ-ÖØ-öø-ÿ])[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/;

  if (!regexCategoria.test(categoria)) {
    return {
      status: false,
      mensagem:
        "O campo 'categoria' contém caracteres inválidos. Use apenas letras, espaços, hífen e apóstrofo.",
    };
  }

  return { status: true };
}
