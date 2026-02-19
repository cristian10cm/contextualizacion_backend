"use client";

import Main from "@/components/layout/home";
import Auth from "@/controllers/auth";
export default function Home() {
  const { loadSesion } = Auth();

  return (
    <div className="flex min-h-screen items-center justify-center w-full b  ">
      <main className="p-4 md:p-0 md:w-full md:max-w-2xl">
        <Main></Main>
      </main>
    </div>
  );
}
