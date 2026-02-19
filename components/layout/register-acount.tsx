"use client";
import NewUser from "@/controllers/user/newUser";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import Link from "next/link";

const Register = () => {
  const { loading, setLogin, authLogin } = NewUser();
  return (
    <div className="min-h-screen flex  w-full items-center justify-center">
      <form
        className="min-w-sm   bg-white p-2 sm:p-6 rounded-xl"
        onSubmit={authLogin}
      >
        <div className="mb-5">
          <Input
            onChange={(e) =>
              setLogin((prev) => ({ ...prev, email: e.target.value }))
            }
            type="email"
            id="email"
            placeholder="Correo electronico"
            required
          />
        </div>
        <div className="mb-5">
          <Input
            onChange={(e) =>
              setLogin((prev) => ({ ...prev, name: e.target.value }))
            }
            type="text"
            id="name"
            placeholder="Nombre completo y apellido."
            required
          />
        </div>
        <div className="mb-5">
          <Input
            type="text"
            onChange={(a) =>
              setLogin((prev) => ({ ...prev, description: a.target.value }))
            }
            id="description"
            placeholder="Escribe una descripción..."
            required
          />
        </div>
        <div className="mb-5">
          <Input
            type="text"
            onChange={(a) =>
              setLogin((prev) => ({ ...prev, photo: a.target.value }))
            }
            id="photo"
            placeholder="Ingresa una foto de perfil..."
            required
          />
        </div>
        <div className="mb-5">
          <Input
            type="text"
            onChange={(a) =>
              setLogin((prev) => ({ ...prev, country: a.target.value }))
            }
            id="country"
            placeholder="País de origen."
            required
          />
        </div>
        <div className="mb-5">
          <Input
            type="text"
            onChange={(a) =>
              setLogin((prev) => ({ ...prev, city: a.target.value }))
            }
            id="city"
            placeholder="Ciudad"
            required
          />
        </div>
        <div className="mb-5">
          <Input
            type="password"
            onChange={(a) =>
              setLogin((prev) => ({ ...prev, password: a.target.value }))
            }
            id="password"
            placeholder="Ingresa una clave"
            required
          />
        </div>
        <div className="flex gap-5 items-center w-full  justify-between ">
          <Link href="/login" className="text-sm text-gray-900 font-semibold">
            Ya tengo cuenta
          </Link>
          <Button type="submit">
            {loading ? "Creando cuenta" : "Crear cuenta"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Register;
