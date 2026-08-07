function status(request, response) {
  response.status(200).json({ chave: "Alunos" });
}

export default status;
