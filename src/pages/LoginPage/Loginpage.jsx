import React, { useState } from "react";
import { LoginTemplate } from "../../components/templates/index";
import { LoginForm } from "../../components/organism/index";

export function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (formData) => {
    setLoading(true);
    setError("");

    try {
      // Simular llamada a API
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Simular validación (aquí irían las credenciales reales)
      if (
        formData.email === "test@example.com" &&
        formData.password === "123456"
      ) {
        console.log("Login exitoso:", formData);
        // Aquí redirigirías al usuario o guardarías el token
      } else {
        setError("Credenciales inválidas");
      }
    } catch (err) {
      setError("Error al iniciar sesión. Inténtalo de nuevo.", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginTemplate>
      <LoginForm onSubmit={handleLogin} loading={loading} error={error} />
    </LoginTemplate>
  );
}
