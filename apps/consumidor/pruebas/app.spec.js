/**
 * Lo que Storybook no enseña: la librería COMPILADA, dentro de una app sin Tailwind.
 * Storybook usa el código fuente y genera clases de Tailwind que las apps no tienen.
 */
import { createRequire } from "node:module";
import { expect, test } from "@playwright/test";

const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");

test.beforeEach(async ({ page }) => {
  const errores = [];
  page.on("pageerror", (e) => errores.push(e.message));
  page.on("console", (m) => m.type() === "error" && errores.push(m.text()));
  page.errores = errores;
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "App de prueba" }),
  ).toBeVisible();
});

test.afterEach(({ page }) => {
  expect(page.errores).toEqual([]);
});

const fallos = async (page, reglas) => {
  await page.addScriptTag({ path: axe });
  // Los colores cambian con una transición: se mide al terminar, no a medio camino.
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => a.effect?.getComputedTiming().endTime !== Infinity)
        .map((a) => a.finished.catch(() => {})),
    ),
  );
  return page.evaluate(async (values) => {
    const r = await window.axe.run(
      document,
      values ? { runOnly: { type: "rule", values } } : {},
    );
    return r.violations.flatMap((v) =>
      v.nodes.map((n) => `${v.id}: ${n.html.slice(0, 120)}`),
    );
  }, reglas);
};

for (const tema of ["Claro", "Oscuro"])
  for (const alto of [false, true])
    test(`${tema}${alto ? " con alto contraste" : ""}: accesible y legible`, async ({
      page,
    }, info) => {
      await page.getByRole("radio", { name: tema, exact: true }).click();
      if (alto)
        await page.getByRole("switch", { name: "Alto contraste" }).click();
      await expect(page.locator("html")).toHaveAttribute(
        "data-theme",
        tema === "Oscuro" ? "dark" : "light",
      );
      expect(await fallos(page)).toEqual([]);
      if (alto)
        expect(await fallos(page, ["color-contrast-enhanced"])).toEqual([]);
      await info.attach("pantalla", {
        body: await page.screenshot({ fullPage: true }),
        contentType: "image/png",
      });
    });

test("el tema elegido se recuerda al recargar, sin destello claro", async ({
  page,
}) => {
  await page.getByRole("radio", { name: "Oscuro" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("radio", { name: "Oscuro" })).toBeChecked();
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(15, 23, 42)",
  );
});

test("«Sistema» sigue al sistema de la persona sin recargar", async ({
  page,
}) => {
  await page.getByRole("radio", { name: "Sistema" }).click();
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("la marca se aclara en oscuro para que se siga leyendo", async ({
  page,
}) => {
  await page.evaluate(() =>
    document.documentElement.style.setProperty("--lb-color-brand", "#7a1f2b"),
  );
  await page.getByRole("radio", { name: "Oscuro" }).click();
  expect(await fallos(page, ["color-contrast"])).toEqual([]);
});

test("un monto mayor al máximo no se cambia: se avisa", async ({ page }) => {
  for (const nombre of ["Adelanto", "Cantidad"]) {
    const campo = page.getByLabel(nombre, { exact: true });
    await campo.fill("700");
    await campo.press("Tab");
    await expect(campo).toHaveValue(/^700/);
    await expect(campo).toHaveAttribute("aria-invalid", "true");
  }
});

test("los iconos giran y miden bien sin Tailwind", async ({ page }) => {
  const flecha = page.getByTestId("flecha").locator("svg");
  const { width, height } = await flecha.boundingBox();
  expect(Math.max(width, height)).toBeLessThanOrEqual(24);
  await expect(
    page.getByTestId("girador").locator("animateTransform"),
  ).toHaveCount(1);
});

test("la lista de Autocomplete no se corta dentro de un Modal", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Abrir modal" }).click();
  await page.getByLabel("Ciudad del modal").click();
  const opcion = page.getByRole("dialog").getByRole("option", { name: "Lima" });
  await expect(opcion).toBeVisible();
  const { x, y, width, height } = await opcion.boundingBox();
  const encima = await opcion.evaluate(
    (el, [px, py]) => el.contains(document.elementFromPoint(px, py)),
    [x + width / 2, y + height / 2],
  );
  expect(encima).toBe(true);
});

test("todo lo que recibe foco con el teclado lo muestra", async ({ page }) => {
  // Se compara cada control con y sin foco: tiene que cambiar algo visible, suyo o de su caja.
  const sinFoco = [];
  for (let i = 0; i < 90; i++) {
    await page.keyboard.press("Tab");
    const r = await page.evaluate(async () => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const foto = () => {
        const partes = [];
        for (let n = el, k = 0; n && k < 4; n = n.parentElement, k++) {
          const s = getComputedStyle(n);
          const color = /rgba\(0, 0, 0, 0\)|transparent/.test(s.outlineColor);
          partes.push(
            s.outlineStyle === "none" || color ? "" : s.outline,
            s.boxShadow,
            s.borderColor,
            s.backgroundColor,
          );
        }
        return partes.join();
      };
      for (const n of document.querySelectorAll("*"))
        n.style.transition = "none";
      const con = foto();
      el.blur();
      // Algunos campos esperan un momento antes de cerrar su lista.
      let sin = foto();
      for (let ms = 0; ms < 500 && sin === con; ms += 25) {
        await new Promise((ok) => setTimeout(ok, 25));
        sin = foto();
      }
      el.focus({ focusVisible: true });
      return con === sin ? el.outerHTML.slice(0, 140) : "";
    });
    if (r === null) break;
    if (r) sinFoco.push(r);
  }
  expect(sinFoco).toEqual([]);
});

test("contraste del sistema (Windows): el estado se distingue sin fondos", async ({
  page,
}) => {
  await page.emulateMedia({ forcedColors: "active" });
  const fondo = (loc) =>
    loc.evaluate((el) => getComputedStyle(el).backgroundColor);
  const elegido = await fondo(
    page.getByRole("radio", { name: "Claro", exact: true }),
  );
  const otro = await fondo(page.getByRole("radio", { name: "Oscuro" }));
  expect(elegido).not.toBe(otro);
});

test("sin reset.css ningún control se queda con el fondo del navegador", async ({
  page,
}) => {
  // En oscuro ese fondo es un gris que no es del tema. Las apps que no cargan reset.css lo veían.
  await page.getByRole("radio", { name: "Oscuro" }).click();
  const controles = await page.evaluate(() => {
    const quitarReset = (hoja) => {
      for (let i = hoja.cssRules.length - 1; i >= 0; i--)
        if (hoja.cssRules[i].name === "lb-reset") hoja.deleteRule(i);
    };
    [...document.styleSheets].forEach(quitarReset);
    document
      .querySelectorAll("*")
      .forEach((n) => (n.style.transition = "none"));
    const fondo = (el) => getComputedStyle(el).backgroundColor;
    const delNavegador = ["input", "button", "select", "textarea"].map((t) => {
      const el = document.body.appendChild(document.createElement(t));
      const color = fondo(el);
      el.remove();
      return color;
    });
    return [...document.querySelectorAll("input, button, select, textarea")]
      .filter((el) => !["checkbox", "radio", "file"].includes(el.type))
      .filter((el) => delNavegador.includes(fondo(el)))
      .map((el) => el.outerHTML.slice(0, 140));
  });
  expect(controles).toEqual([]);
});

test("una zona clara sigue clara dentro de una app en oscuro, con la marca de la app", async ({
  page,
}) => {
  const claros = await page.evaluate(() => {
    const colores = (tema) => {
      const caja = document.body.appendChild(document.createElement("div"));
      Object.assign(caja.dataset, { theme: tema, contrast: "normal" });
      const estilo = getComputedStyle(caja);
      const nombres = ["background", "foreground", "primary", "emerald-strong"];
      const valores = nombres.map((n) =>
        estilo.getPropertyValue(`--lb-color-${n}`),
      );
      caja.remove();
      return valores.join("|");
    };
    const { dataset, style } = document.documentElement;
    style.setProperty("--lb-color-brand", "#0f766e");
    dataset.theme = "light";
    const enClaro = colores("light");
    dataset.theme = "dark";
    return { enClaro, enOscuro: colores("light"), oscuro: colores("dark") };
  });
  expect(claros.enOscuro).toBe(claros.enClaro);
  expect(claros.enOscuro).toContain("#0f766e");
  expect(claros.enOscuro).not.toBe(claros.oscuro);
});
