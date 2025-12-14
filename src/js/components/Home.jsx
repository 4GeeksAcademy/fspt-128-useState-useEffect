// 1️⃣ ¿Qué son los Hooks en React?
// Los Hooks son funciones especiales que nos permiten usar características de React (como estado y ciclo de vida) en componentes funcionales, sin necesidad de usar clases.
// 👉 Antes de los Hooks, estas cosas solo se podían hacer con componentes de clase.
// Los Hooks más usados son:
// useState → manejar estado
// useEffect → manejar efectos secundarios

// 2️⃣ Hook useState
// 📌 ¿Qué es useState?
// useState es un Hook que nos permite crear y manejar estado dentro de un componente funcional.
// El estado es información que puede cambiar con el tiempo y que afecta lo que se muestra en pantalla.
// ⚙️ ¿Cómo funciona useState?
// const [estado, setEstado] = useState(valorInicial);
// estado → valor actual del estado
// setEstado → función para actualizar el estado
// valorInicial → valor inicial del estado
// Cuando llamamos a setEstado, React:
// Actualiza el estado
// Vuelve a renderizar el componente

// import { useState } from "react";

// function Contador() {
//   const [contador, setContador] = useState(0);

//   return (
//     <div>
//       <p>Contador: {contador}</p>
//       <button onClick={() => setContador(contador + 1)}>
//         Incrementar
//       </button>
//     </div>
//   );
// }

// export default Contador;


// Hook useEffect
// 📌 ¿Qué es useEffect?
// useEffect se usa para manejar efectos secundarios, por ejemplo:
// Llamadas a una API
// Manipular el DOM
// Suscripciones
// Ejecutar código cuando cambia un estado
// Es similar a los métodos del ciclo de vida:
// componentDidMount
// componentDidUpdate
// componentWillUnmount

// ⚙️ ¿Cómo funciona useEffect?
// useEffect(() => {
//   // código a ejecutar
// }, [dependencias]);


// La función se ejecuta cuando el componente se renderiza
// El array de dependencias indica cuándo se ejecuta el efecto
// Casos comunes:
// [] → se ejecuta una sola vez (al montar)
// [estado] → se ejecuta cuando cambia ese estado
// Sin array → se ejecuta en cada render

// 🧠 Ejemplo simple de useEffect
// import { useEffect } from "react";

// function Ejemplo() {
//   useEffect(() => {
//     console.log("El componente se montó");
//   }, []);

//   return <p>Mira la consola</p>;
// }

// export default Ejemplo;



//include images into your bundle
import { useEffect, useState } from "react";
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {

	const [oscuro, setOscuro] = useState(false);

	useEffect(() => {
		console.log(
			oscuro ? "Modo oscuro activado" : "Modo claro activado"
		);
	}, [oscuro]);




	return (
		<div
			className={`container mt-5 p-4 rounded 
        ${oscuro ? "bg-dark text-light" : "bg-light text-dark"}`}
		>
			<h2 className="text-center mb-3">
				{oscuro ? "🌙 Modo Oscuro" : "☀️ Modo Claro"}
			</h2>

			{/* Renderizado condicional */}
			{oscuro ? (
				<p className="text-center">
					Estás usando el modo oscuro.
				</p>
			) : (
				<p className="text-center">
					Estás usando el modo claro.
				</p>
			)}

			<div className="d-flex justify-content-center">
				<button
					className={`btn ${oscuro ? "btn-light" : "btn-dark"}`}
					onClick={() => setOscuro(!oscuro)}
				>
					Cambiar modo
				</button>
			</div>
		</div>
	);
};

export default Home;