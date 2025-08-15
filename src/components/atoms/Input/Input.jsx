import React from "react";
import styled, { css } from "styled-components";

const StyledInput = styled.input`
  width: 100%;
  height: 40px;
  padding: 0 ${({ theme }) => theme.space[3]};
  font-size: ${({ theme }) => theme.type.size.md};
  border: 1px solid ${({ theme }) => theme.color.border.default};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.color.bg.surface};
  color: ${({ theme }) => theme.color.text.primary};
  transition: border-color 0.2s, box-shadow 0.2s;

  &::placeholder {
    color: ${({ theme }) => theme.color.text.secondary};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.color.border.focus};
    box-shadow: ${({ theme }) => theme.shadow.focus};
  }

  ${({ $invalid, theme }) =>
    $invalid &&
    css`
      border-color: ${theme.color.intent.danger};
      &:focus {
        border-color: ${theme.color.intent.danger};
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
      }
    `}

  &:disabled {
    background: ${({ theme }) => theme.color.bg.subtle};
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

/**
 * Input básico del Design System
 * Átomo reutilizable que funciona en cualquier contexto
 *
 * @component
 * @param {Object} props - Propiedades del componente
 * @param {boolean} [props.invalid=false] - Si el input tiene un estado de error/inválido
 * @param {("text"|"email"|"password"|"number"|"tel"|"url"|"search")} [props.type="text"] - Tipo de input HTML
 * @param {string} [props.placeholder] - Texto de ayuda mostrado cuando está vacío
 * @param {string} [props.value] - Valor actual del input
 * @param {Function} [props.onChange] - Función ejecutada cuando cambia el valor
 * @param {Function} [props.onFocus] - Función ejecutada al enfocar el input
 * @param {Function} [props.onBlur] - Función ejecutada al desenfocar el input
 * @param {boolean} [props.disabled=false] - Si el input está deshabilitado
 * @param {boolean} [props.required=false] - Si el input es requerido
 * @param {string} [props.id] - ID único del input (importante para accesibilidad)
 * @param {string} [props.name] - Nombre del input para formularios
 * @param {string} [props.autoComplete] - Autocompletado del navegador
 *
 * @example
 * // Input básico
 * <Input placeholder="Escribe algo..." />
 *
 * @example
 * // Input con estado de error
 * <Input invalid placeholder="Email" value="email-invalido" />
 */
export function Input({
  type = "text",
  invalid = false,
  disabled = false,
  required = false,
  ...rest
}) {
  return (
    <StyledInput
      $invalid={invalid}
      type={type}
      disabled={disabled}
      required={required}
      {...rest}
    />
  );
}


