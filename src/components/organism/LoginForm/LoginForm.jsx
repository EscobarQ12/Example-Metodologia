import React, { useState } from "react";
import styled from "styled-components";
import { TextField } from "../../molecules/index";
import { Button, Text } from "../../atoms/index";

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space[4]};
  width: 100%;
  max-width: 400px;
`;

const Title = styled.h1`
  font-size: ${({ theme }) => theme.type.size.xl};
  font-weight: ${({ theme }) => theme.type.weight.semibold};
  color: ${({ theme }) => theme.color.text.primary};
  margin: 0 0 ${({ theme }) => theme.space[6]} 0;
  text-align: center;
`;

/**
 * Formulario de login del Design System
 * Organismo que maneja la lógica de autenticación
 *
 * @component
 * @param {Object} props - Propiedades del componente
 * @param {Function} props.onSubmit - Función ejecutada al enviar el formulario
 * @param {boolean} [props.loading=false] - Si el formulario está en estado de carga
 * @param {string} [props.error=""] - Mensaje de error general del formulario
 *
 * @example
 * <LoginForm
 *   onSubmit={(data) => console.log(data)}
 *   loading={false}
 *   error="Credenciales incorrectas"
 * />
 */
export function LoginForm({ onSubmit, loading = false, error = "" }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = "El email es requerido";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "El email no es válido";
    }

    if (!formData.password) {
      newErrors.password = "La contraseña es requerida";
    } else if (formData.password.length < 6) {
      newErrors.password = "La contraseña debe tener al menos 6 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Title>Iniciar Sesión</Title>

      {error && (
        <Text tone="danger" role="alert">
          {error}
        </Text>
      )}

      <TextField
        label="Email"
        type="email"
        placeholder="tu@email.com"
        value={formData.email}
        onChange={handleChange("email")}
        error={errors.email}
        required
        autoComplete="email"
      />

      <TextField
        label="Contraseña"
        type="password"
        placeholder="••••••••"
        value={formData.password}
        onChange={handleChange("password")}
        error={errors.password}
        required
        autoComplete="current-password"
      />

      <Button type="submit" fullWidth loading={loading} disabled={loading}>
        {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
      </Button>
    </Form>
  );
}
