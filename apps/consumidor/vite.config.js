// Sin plugin de React a propósito: el JSX lo resuelve Vite y no hace falta nada más.
export default {
  oxc: { jsx: { runtime: "automatic" } },
  server: { port: 5190 },
  preview: { port: 5190, strictPort: true },
};
