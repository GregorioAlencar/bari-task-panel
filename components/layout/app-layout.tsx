import { ClipboardCheck } from "lucide-react";
import { ReactNode } from "react";

interface AppLayoutProps {
  children: ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <div className="min-h-screen bg-zinc-500 text-zinc-100 ">
      <header className="border-b border-zinc-800 bg-zinc-900/60 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-800">
            <ClipboardCheck className="h-6 w-6 text-zinc-100" />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Painel de Tarefas
            </h1>
            <p className="text-sm text-zinc-400">
              Gerencie as tarefas da sua equipe
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="space-y-6">{children}</div>
      </main>
    </div>
  );
};

export default AppLayout;
