import { Header } from "@/components/header";

export const App = () => {
  return (
    <div className="flex h-dvh flex-col text-sm">
      <Header />
      <main className="flex-1 px-4"></main>
    </div>
  );
};
