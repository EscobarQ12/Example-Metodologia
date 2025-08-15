import styled from "styled-components";

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  /* Canvas background from theme: neutral[50] = #f8fafc */
  background: ${({ theme }) => theme.color.bg.canvas};
  /* Space[4] from theme: 16px */
  padding: ${({ theme }) => theme.space[4]};
`;

const Card = styled.div`
  /* Surface background from theme: neutral[0] = #fff */
  background: ${({ theme }) => theme.color.bg.surface};
  /* Radius.lg from theme: 14px */
  border-radius: ${({ theme }) => theme.radius.lg};
  /* Shadow.sm from theme: "0 1px 2px rgba(0,0,0,0.08)" */
  box-shadow: ${({ theme }) => theme.shadow.sm};
  /* Space[8] from theme: 32px */
  padding: ${({ theme }) => theme.space[8]};
  width: 100%;
  max-width: 480px;
`;

/**
 * Template de página de login del Design System
 * "La maqueta de una página: organiza zonas (slots)" - metodología
 * Define el esqueleto, no el contenido real
 *
 * @component
 * @param {Object} props - Propiedades del componente
 * @param {React.ReactNode} props.children - Contenido a mostrar dentro del template. Típicamente un organismo como LoginForm
 *
 * @example
 * // Uso en una página
 * <LoginTemplate>
 *   <LoginForm onSubmit={handleLogin} />
 * </LoginTemplate>
 */
export function LoginTemplate({ children }) {
  return (
    <Container>
      <Card>{children}</Card>
    </Container>
  );
}

