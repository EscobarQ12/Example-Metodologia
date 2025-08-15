import React, { useState, useEffect } from "react";
import { LoginTemplate } from "../../components/templates/index";
import { Button } from "../../components/atoms/index";

/**
 * Página de ejemplo con malas prácticas intencionales.
 * Propósito: mostrar warnings de React / malas prácticas para aprendizaje.
 * NO usar estos patrones en producción.
 */
export function BadPracticesPage() {
  // 1) estado inicial `undefined` -> luego se vuelve string: provoca
  //    warning: "A component is changing an uncontrolled input to be controlled"
  const [text, setText] = useState(); // intentionally undefined

  useEffect(() => {
    // después de 1s, fijamos un valor (de undefined a string)
    const t = setTimeout(() => {
      setText("ahora controlado");
      console.warn(
        "(intencional) setText llamado para forzar uncontrolled->controlled"
      );
    }, 1000);

    return () => clearTimeout(t);
  }, []);

  // Función con eval (mala práctica de seguridad)
  function runEval() {
    try {
      // eslint-disable-next-line no-eval
      eval("console.warn('eval ejecutado — mala práctica')");
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <LoginTemplate>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <h1>Demo: Malas prácticas y warnings</h1>

        {/* 2) Uso de atributo DOM inválido: `class` en lugar de `className` */}
        <div class="bad-class">
          Esta DIV usa `class` (prop inválida para React).
        </div>

        {/* 3) `label` con `for` en lugar de `htmlFor` */}
        <label for="demo-input">Etiqueta con `for` (prop inválida)</label>

        {/* 4) Input que pasa de uncontrolled (no value) a controlled (value string) */}
        <input
          id="demo-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Empieza como uncontrolled, luego controlled"
        />

        {/* 5) Botón que ejecuta eval */}
        <Button onClick={runEval}>Ejecutar eval (mala práctica)</Button>

        <p style={{ color: "#a00" }}>
          Observa la consola del navegador en modo desarrollo para ver los
          warnings (propiedades DOM inválidas y el warning de uncontrolled →
          controlled).
        </p>
      </div>
    </LoginTemplate>
  );
}

export default BadPracticesPage;
