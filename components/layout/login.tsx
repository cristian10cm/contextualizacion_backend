"use client";
import LoginHook from "@/controllers/login";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import Link from "next/link";

const Login = () => {
  const { loading, setLogin, authLogin } = LoginHook();
  return (
    <div className="min-h-screen flex  w-full items-center justify-center">
      <form
      className="min-w-sm   bg-white p-2 sm:p-6 rounded-xl"
      onSubmit={authLogin}
    >
      <div className="mb-5">
        <label
          htmlFor="email"
          className="block mb-2.5 text-sm font-medium text-heading"
        >
          Tu correo
        </label>
        <Input
          onChange={(e) =>
            setLogin((prev) => ({ ...prev, email: e.target.value }))
          }
          type="email"
          id="email"
          className=""
          placeholder="tucorreo@gmail.com"
          required
        />
      </div>
      <div className="mb-5">
        <label
          htmlFor="password"
          className="block mb-2.5 text-sm font-medium text-heading"
        >
          Tu contraseña
        </label>
        <Input
          type="password"
          onChange={(a) =>
            setLogin((prev) => ({ ...prev, password: a.target.value }))
          }
          id="password"
          className=""
          placeholder="••••••••"
          required
        />
      </div>
      <div className="flex gap-5 items-center w-full  justify-between ">
        <Link href="/register" className="text-sm text-gray-900 font-semibold">
          Crear cuenta
        </Link>
        <Button
          type="submit"
          className=""
        >
          {loading ? "Ingresando" : "Ingresar"}
        </Button>
      </div>
    </form>
    </div>
  );
};

export default Login;
