export class BibliotecaException extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

export class ItemIndisponivelException extends BibliotecaException {
  constructor() {
    super("O item está indisponível.");
  }
}

export class UsuarioBloqueadoException extends BibliotecaException {
  constructor() {
    super("O usuário está bloqueado.");
  }
}

export class ItemNaoEncontradoException extends BibliotecaException {
  constructor() {
    super("O item não foi encontrado.");
  }
}

export class UsuarioNaoEncontradoException extends BibliotecaException {
  constructor() {
    super("O usuário não foi encontrado.");
  }
}
