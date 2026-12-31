import {
  Controls,
  Description,
  Primary,
  Stories,
  Subtitle,
  Title,
  useOf,
} from "@storybook/addon-docs/blocks";
import indice from "../../../packages/ui/docs/indice.json";

interface Ficha {
  nombre: string;
  resumen: string;
  usarCuando: string;
  evitarCuando: string;
  obsoleto?: boolean;
  reemplazo?: string;
  historia: string | null;
}

/** Lo del catálogo que hay que saber antes de usar el componente: sale de indice.json, generado. */
function CuandoUsarlo() {
  const { preparedMeta } = useOf("meta", ["meta"]);
  const fichas = (indice as Ficha[]).filter(
    (f) => f.historia === preparedMeta.title,
  );
  const propia = preparedMeta.title.split("/").pop();
  const ficha = fichas.find((f) => f.nombre === propia) ?? fichas[0];
  if (!ficha) return null;
  // Storybook no encuentra el comentario de algunos componentes (forwardRef): se toma del catálogo.
  const conDescripcion =
    preparedMeta.parameters.docs?.description?.component ||
    (preparedMeta.component as { __docgenInfo?: { description?: string } })
      ?.__docgenInfo?.description;
  const nombres = fichas.filter((f) => f.obsoleto === ficha.obsoleto);
  return (
    <>
      {!conDescripcion && <p>{ficha.resumen.replace(/`/g, "")}</p>}
      {ficha.obsoleto && (
        <blockquote role="note">
          <strong>Obsoleto.</strong> {ficha.reemplazo?.replace(/`/g, "")} No lo
          uses en código nuevo.
        </blockquote>
      )}
      <pre>
        <code>{`import { ${nombres.map((f) => f.nombre).join(", ")} } from "@rubenpazch/ui";`}</code>
      </pre>
      <ul>
        {!ficha.obsoleto && (
          <>
            <li>
              <strong>Usar cuando:</strong> {ficha.usarCuando}
            </li>
            <li>
              <strong>Evitar cuando:</strong> {ficha.evitarCuando}
            </li>
          </>
        )}
        <li>
          <strong>Ficha en texto</strong> (props y tipos, para agentes):{" "}
          {nombres.map((f, i) => (
            <span key={f.nombre}>
              {i > 0 && ", "}
              <a href={`./componentes/${f.nombre}.md`} target="_blank">
                {f.nombre}.md
              </a>
            </span>
          ))}
        </li>
      </ul>
    </>
  );
}

/** La página de documentación de siempre, con «cuándo usarlo» antes del ejemplo. */
export function PaginaComponente() {
  return (
    <>
      <Title />
      <Subtitle />
      <Description />
      <CuandoUsarlo />
      <Primary />
      <Controls />
      <Stories />
    </>
  );
}
