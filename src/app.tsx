import { useState } from "react";

import { Header } from "@/components/header";
import { Toolbar } from "@/components/toolbar";

export const App = () => {
  const [code, setCode] = useState("");

  return (
    <div className="flex h-dvh flex-col text-sm">
      <Header />
      <Toolbar
        code={code}
        onCodeChange={setCode}
        onTranslate={() => console.log(code)}
      />
      <main className="flex-1 overflow-auto px-5">
        <pre>{code}</pre>
      </main>
    </div>
  );
};
