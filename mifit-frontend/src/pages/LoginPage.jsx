import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/login-page.css"
import { FiEye, FiEyeOff } from "react-icons/fi";

export const Login = () => {
  const API_URL = import.meta.env.VITE_EXPRESS || import.meta.env.VITE_API_URL 

  const navigate = useNavigate()
  const { login } = useAuth()

  //Usamos estados para manejar los input de email, contraseña y error
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  //Estado para mostrar u ocultar la contraseña con el icono del ojo
  const [verPassword, setVerPassword] = useState(false)

  //Usamos el useEffect para cargar el último email usado desde el localStorage
  useEffect(() => {
    const savedEmail = localStorage.getItem("lastEmail")
    if (savedEmail) {
      setEmail(savedEmail)
    }
  }, [])
//Función que funciona cuando enviamos el formulario de login y limpia errores y guarda el último email usado. 
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    try {
      //hacemos una petición POST a la API para loguear al usuario
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      //En esta parte del token me he apoyado un poco en la IA para que me ayude a hacer el login 
      //Convierte la respuesta a JSON y si el servidor responde bien guarda el token y datos del usuario en el localStorage y navega a la página principal
      const data = await response.json()
      if (response.ok) {
        login({
          token: data.token,
          user: data.user || null,
          userId: data.user?._id,
          email,
        })

        navigate("/");
      } else {
        setError(data.message || "Credenciales incorrectas")
      }
    } catch (err) {
      setError("Error al conectar con el servidor")
    }
  };


  //Input de formulario de Login para rellenar
  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2 className="titulo">Iniciar Sesión</h2>

        {error && <p className="error-message">{error}</p>}

        <input className="inputformulario" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <div className="password-wrapper">
          <input className="inputformulario" type={verPassword ? "text" : "password"} placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="button" className="ver-password" onClick={() => setVerPassword(!verPassword)} aria-label={verPassword ? "Ocultar contraseña" : "Mostrar contraseña"}>
            {verPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>

        <button className="submit-button" type="submit">
          Iniciar Sesión
        </button>

        <p> ¿No tienes cuenta? <a href="/register">Regístrate</a>
        </p>
      </form>
    </div>
  );
};




