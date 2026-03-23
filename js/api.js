export const pets = {
  async procurarPet() {
    try {
      const resposta = await fetch("http://localhost:3001/pets");
      const dados = await resposta.json();
      return dados;
    } catch {
      throw new Error("Erro ao buscar pets");
    }
  }
};