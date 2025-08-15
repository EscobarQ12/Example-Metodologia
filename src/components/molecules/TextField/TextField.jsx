import React, { useState } from "react";
import styled from "styled-components";
import { Input, Text } from "../../atoms/index";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[1]};
  width: 100%;
`;

const Label = styled.label`
  font-size: ${({ theme }) => theme.type.size.sm};
  font-weight: ${({ theme }) => theme.type.weight.medium};
  color: ${({ theme }) => theme.color.text.primary};
`;

const ErrorMessage = styled(Text)`
  font-size: ${({ theme }) => theme.type.size.xs};
  margin-top: ${({ theme }) => theme.space[1]};
`;

/**
 * Campo de texto completo con etiqueta, input y mensaje de error.
 * Combina átomos para crear una molécula accesible y reutilizable.
 *
 * @component
 * @param {Object} props - Propiedades del componente
 * @param {string} props.label - Etiqueta del campo de texto
 * @param {string} [props.type="text"] - Tipo de input (ej: "text", "email", "password")
 * @param {string} [props.placeholder] - Texto de ayuda dentro del input
 * @param {string} [props.value] - Valor actual del input
 * @param {Function} props.onChange - Función ejecutada al cambiar el valor del input
 * @param {string} [props.error] - Mensaje de error asociado al campo
 * @param {boolean} [props.required=false] - Si el campo es obligatorio
 * @param {string} [props.id] - ID único del campo. Si no se pasa, se genera automáticamente
 * @param {boolean} [props.disabled=false] - Si el campo está deshabilitado
 * @param {string} [props.autoComplete] - Valor del atributo autocomplete del input
 *
 * @example
 * // Uso básico
 * <TextField
 *   label="Email"
 *   type="email"
 *   placeholder="tu@email.com"
 *   value={email}
 *   onChange={(e) => setEmail(e.target.value)}
 *   error="El email es inválido"
 *   required
 * />
 */
export function TextField({
  label,
  error,
  required = false,
  disabled = false,
  type = "text",
  id,
  ...inputProps
}) {
  const [fieldId] = useState(
    id || `field-${Math.random().toString(36).substring(2, 9)}`
  );
  const errorId = error ? `${fieldId}-error` : undefined;

  return (
    <Container>
      {label && (
        <Label htmlFor={fieldId}>
          {label}
          {required && <span style={{ color: "red" }}> *</span>}
        </Label>
      )}
      <Input
        id={fieldId}
        type={type}
        required={required}
        disabled={disabled}
        invalid={!!error}
        aria-describedby={errorId}
        {...inputProps}
      />
      {error && (
        <ErrorMessage id={errorId} tone="danger" role="alert">
          {error}
        </ErrorMessage>
      )}
    </Container>
  );
}

