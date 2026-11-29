import { Link } from "react-router-dom";
import { Icon } from "@/components/ui/Icon";

export function NaoEncontradaPage() {
  return (
    <main className="mx-auto flex w-full max-w-container-max flex-col items-center justify-center px-margin-mobile py-24 text-center md:px-margin-desktop">
      <Icon name="pets" filled className="mb-6 text-6xl text-primary" />
      <h1 className="mb-2 font-headline-lg text-3xl font-bold text-on-surface">
        Página não encontrada
      </h1>
      <p className="mb-8 max-w-md text-on-surface-variant">
        O endereço que você acessou não existe ou foi movido.
      </p>
      <Link
        to="/"
        className="rounded-full bg-primary px-6 py-3 font-label-md font-bold text-on-primary transition-colors hover:bg-primary-container"
      >
        Voltar para o início
      </Link>
    </main>
  );
}
