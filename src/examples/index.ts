import helloWorld from "./hello-world.cpp?raw";
import factorial from "./factorial.cpp?raw";
import arraySum from "./array-sum.cpp?raw";
import strings from "./strings.cpp?raw";
import controlFlow from "./control-flow.cpp?raw";

export interface Example {
  id: string;
  title: string;
  description: string;
  code: string;
}

export const EXAMPLES: Example[] = [
  {
    id: "hello-world",
    title: "Hello, world",
    description: "Вывод строки через cout",
    code: helloWorld,
  },
  {
    id: "factorial",
    title: "Факториал",
    description: "Рекурсия, цикл for, cin и cout",
    code: factorial,
  },
  {
    id: "array-sum",
    title: "Сумма массива",
    description: "Массивы, инициализация {1, 2, 3}, функции",
    code: arraySum,
  },
  {
    id: "strings",
    title: "Строки",
    description: "string: склейка, сравнения, length()",
    code: strings,
  },
  {
    id: "control-flow",
    title: "Ветвления и циклы",
    description: "if / else, while, break и continue",
    code: controlFlow,
  },
];
