import React from "react";
import styled, { css } from "styled-components";

const sizeMap = {
  xs: { h: 28, px: 8, fs: "xs", icon: 16 },
  sm: { h: 32, px: 12, fs: "sm", icon: 18 },
  md: { h: 40, px: 16, fs: "md", icon: 20 },
  lg: { h: 48, px: 20, fs: "lg", icon: 22 },
};

const StyledButton = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space[2]};
  height: ${({ $size }) => sizeMap[$size].h}px;
  padding: 0 ${({ $size }) => sizeMap[$size].px}px;
  font-size: ${({ theme, $size }) => theme.type.size[sizeMap[$size].fs]};
  border-radius: ${({ theme, $shape }) =>
    $shape === "pill" ? theme.radius.pill : theme.radius.md};
  border: 1px solid transparent;
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
  transition: transform 0.02s, box-shadow 0.2s, background-color 0.2s,
    color 0.2s, border-color 0.2s;

  ${({ theme, $variant, $tone }) => {
    const c = theme.color;
    switch ($variant) {
      case "solid":
        return css`
          background: ${c.intent[$tone] ?? c.intent.primary};
          color: ${c.text.inverse};
          box-shadow: ${theme.shadow.sm};
          &:hover {
            background: ${c.intent.primaryHover};
          }
          &:active {
            transform: translateY(1px);
          }
        `;
      case "outline":
        return css`
          background: transparent;
          color: ${c.text.primary};
          border-color: ${c.border.default};
          &:hover {
            background: ${theme.color.bg.subtle};
          }
          &:active {
            transform: translateY(1px);
          }
        `;
      case "ghost":
        return css`
          background: transparent;
          color: ${c.intent[$tone] ?? c.intent.primary};
          &:hover {
            background: ${theme.color.bg.subtle};
          }
          &:active {
            transform: translateY(1px);
          }
        `;
      default:
        return "";
    }
  }}

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadow.focus};
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
    pointer-events: none;
  }
`;

const Spinner = styled.span`
  position: absolute;
  inset: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  &::after {
    content: "";
    width: 1em;
    height: 1em;
    border-radius: 50%;
    border: 2px solid currentColor;
    border-right-color: transparent;
    animation: spin 0.7s linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

/**
 * Botón versátil del Design System siguiendo Atomic Design.
 * Este componente es un átomo reutilizable que soporta múltiples variantes, tonos, tamaños y estados.
 *
 * @component
 * @param {Object} props - Propiedades del componente.
 * @param {("solid"|"outline"|"ghost")} [props.variant="solid"] - Estilo visual del botón.
 * @param {("primary"|"neutral"|"success"|"warning"|"danger")} [props.tone="primary"] - Color/intención del botón.
 * @param {("xs"|"sm"|"md"|"lg")} [props.size="md"] - Tamaño del botón.
 * @param {("default"|"pill")} [props.shape="default"] - Forma del botón.
 * @param {boolean} [props.fullWidth=false] - Si el botón ocupa todo el ancho disponible.
 * @param {boolean} [props.loading=false] - Si muestra spinner de carga.
 * @param {boolean} [props.disabled=false] - Si el botón está deshabilitado.
 * @param {React.ReactNode} props.children - Contenido del botón.
 * @param {Function} [props.onClick] - Función ejecutada al hacer clic en el botón.
 * @param {("button"|"submit"|"reset")} [props.type="button"] - Tipo de botón HTML.
 * @param {React.ElementType} [props.as] - Elemento HTML o componente React a renderizar.
 */
export function Button({
  variant = "solid",
  tone = "primary",
  size = "md",
  shape = "default",
  fullWidth = false,
  loading = false,
  disabled = false,
  type = "button",
  children,
  ...rest
}) {
  return (
    <StyledButton
      $variant={variant}
      $tone={tone}
      $size={size}
      $shape={shape}
      $fullWidth={fullWidth}
      $loading={loading}
      disabled={disabled}
      type={type}
      {...rest}
    >
      {loading && <Spinner aria-hidden="true" />}
      <span style={{ display: loading ? "none" : "inline-flex" }}>
        {children}
      </span>
    </StyledButton>
  );
}
