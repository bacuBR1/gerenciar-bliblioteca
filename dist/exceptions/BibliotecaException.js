"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioNaoEncontradoException = exports.ItemNaoEncontradoException = exports.UsuarioBloqueadoException = exports.ItemIndisponivelException = exports.BibliotecaException = void 0;
class BibliotecaException extends Error {
    constructor(message) {
        super(message);
        this.name = new.target.name;
    }
}
exports.BibliotecaException = BibliotecaException;
class ItemIndisponivelException extends BibliotecaException {
    constructor() {
        super("O item está indisponível.");
    }
}
exports.ItemIndisponivelException = ItemIndisponivelException;
class UsuarioBloqueadoException extends BibliotecaException {
    constructor() {
        super("O usuário está bloqueado.");
    }
}
exports.UsuarioBloqueadoException = UsuarioBloqueadoException;
class ItemNaoEncontradoException extends BibliotecaException {
    constructor() {
        super("O item não foi encontrado.");
    }
}
exports.ItemNaoEncontradoException = ItemNaoEncontradoException;
class UsuarioNaoEncontradoException extends BibliotecaException {
    constructor() {
        super("O usuário não foi encontrado.");
    }
}
exports.UsuarioNaoEncontradoException = UsuarioNaoEncontradoException;
