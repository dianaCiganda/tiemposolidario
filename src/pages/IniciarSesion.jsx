import React from "react";
import { useNavigate, Link } from "react-router-dom";
import "../stiles/Inicio.css";
import Swal from "sweetalert2";

function InicioSesion({ setIsLoggedIn }) {
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        const email = e.target.email.value;
        const contrasenia = e.target.contrasenia.value;

        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        const userFound = usuarios.find(
            (u) => u.email === email && u.contrasenia === contrasenia
        );

        if (!userFound) {
            Swal.fire("Correo o contraseña incorrectos");
            return;
        }

        // Guardar usuario logueado
        localStorage.setItem("usuarioLogueado", JSON.stringify(userFound));

        // 🔥 ACTIVAR SESIÓN
        setIsLoggedIn(true);

        navigate("/miperfil");
    };

    return (
        <>

                    <form className="form-login" onSubmit={handleLogin}>
                        <h2>Inicia sesión</h2>

                        <input type="email" name="email" placeholder="Correo" required />
                        <input type="password" name="contrasenia" placeholder="Contraseña" required />

                        <button type="submit" className="boton-secundario">
                            Iniciar sesión
                        </button>
                    </form>
        </>
    );
}

export default InicioSesion;
