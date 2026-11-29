export interface IUsuario {
  id: number;
  nombre: string;
  email: string;
  rol: 'organizador' | 'ayudante';
}

export interface ILoginRespuesta {
  token: string;
  usuario: IUsuario;
}
