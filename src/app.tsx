import { useHealth } from "@/hooks/use-health";
import { useTranslate } from "@/hooks/use-translate";

const CHECK_CODE = "int main() { int x = ; return 0; }";

export const App = () => {
  const healthQuery = useHealth();
  const translateMutation = useTranslate();

  return (
    <div>
      <p>
        Сервер: {healthQuery.isSuccess && "доступен"}
        {healthQuery.isError && "недоступен"}
      </p>
      <button
        type="button"
        disabled={translateMutation.isPending}
        onClick={() => translateMutation.mutate(CHECK_CODE)}
      >
        Транслировать
      </button>
      {translateMutation.isSuccess && (
        <pre>
          {translateMutation.data.output} за{" "}
          {Math.round(translateMutation.data.durationMs)} мс
        </pre>
      )}
      {translateMutation.isError && <p>{translateMutation.error.message}</p>}
    </div>
  );
};
