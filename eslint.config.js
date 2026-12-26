import ts from "typescript-eslint";
export default [
  { ignores: ["src/routeTree.gen.ts"] },
  ...ts.configs.recommended,
];
