export type Porte = 'PEQUENO' | 'MEDIO' | 'GRANDE';

// Dados enviados em POST /animais e PUT /animais/:id. Não tem id nem usuarioId:
// o backend define o dono pela sessão.
export type PetEntrada = {
  nome: FormDataEntryValue | null;
  especie: FormDataEntryValue | null;
  idade: number;
  porte: FormDataEntryValue | null;
  raca: string | null;
};

// Registro devolvido pela API em GET, POST e PUT /animais.
export type Pet = {
  id: number;
  nome: string;
  especie: string;
  idade: number;
  porte: Porte;
  raca: string | null;
};
