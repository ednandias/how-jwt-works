import { sign } from "./jwt/sign";
import { verify } from "./jwt/verify";

const secret = "#ludmillo";

const token = sign({
  exp: Date.now() + 24 * 60 * 60 * 1000, // horas * minutos * segundos * milisegundos
  data: {
    sub: "@ednan.dias",
  },
  secret,
});

const decoded = verify({
  token: token,
  secret,
});

console.log({ decoded });
