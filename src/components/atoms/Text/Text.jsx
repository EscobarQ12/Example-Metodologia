import styled from "styled-components";

const StyledText = styled.span`
  font-family: ${({ theme }) => theme.type.fontFamily};
  font-size: ${({ theme, $size }) => theme.type.size[$size]};
  font-weight: ${({ theme, $weight }) => theme.type.weight[$weight]};
  line-height: ${({ theme }) => theme.type.lineHeight.normal};
  color: ${({ theme, $tone }) =>
    $tone === "danger"
      ? theme.color.intent.danger
      : $tone === "secondary"
      ? theme.color.text.secondary
      : theme.color.text.primary};
  margin: 0;
`;

/**
 * Componente de texto versátil del Design System
 * Átomo base para toda la tipografía de la aplicación
 *
 * @component
 * @param {Object} props - Propiedades del componente
 * @param {("xs"|"sm"|"md"|"lg"|"xl")} [props.size="md"] - Tamaño del texto basado en tokens tipográficos
 * @param {("regular"|"medium"|"semibold")} [props.weight="regular"] - Peso de la fuente
 * @param {("primary"|"secondary"|"danger")} [props.tone="primary"] - Tono/color del texto
 * @param {React.ElementType} [props.as="span"] - Elemento HTML a renderizar
 * @param {React.ReactNode} props.children - Contenido del texto
 *
 * @example
 * // Texto básico
 * <Text>Contenido normal</Text>
 *
 * @example
 * // Texto personalizado
 * <Text size="lg" weight="semibold" tone="danger">
 *   Mensaje de error importante
 * </Text>
 */

// Componente principal con validación
export function Text({
  size = "md",
  weight = "regular",
  tone = "primary",
  as = "span",
  children,
  ...rest
}) {
  return (
    <StyledText as={as} $size={size} $weight={weight} $tone={tone} {...rest}>
      {children}
    </StyledText>
  );
}

