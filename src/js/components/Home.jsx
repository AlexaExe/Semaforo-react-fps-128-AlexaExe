import React, { useState } from "react";

//include images into your bundle
import { Button } from "bootstrap";

//create your first component
const Home = () => {
	const [oscuro, setOscuro] = useState(false)
	const [luzActiva, setLuz] = useState("red")
	const [bonusActivo, setBonusActivo] = useState(false);

	return (


		<div className={`home-container ${oscuro ? "modo-oscuro" : "modo-claro"}`}>
			<h2 className="text-center mb-3"> {oscuro ? "🌙Modo Oscuro" : "🌞Modo Claro"}</h2>
			{
				oscuro ? (
					<p className="text-center">Estás usando el modo oscuro</p>

				) :
					(
						<p className="text-center">Estás usando el modo claro</p>
					)
			}

			<div className="text-center mb-4">
				<button className={`btn ${oscuro ? "btn-light" : "btn-dark"}`} onClick={() => setOscuro(!oscuro)}>Cambia modo </button>
			</div>


			<div className="text-center d-flex flex-column align-items-center">
				<div className=" semaforo ">

					<div className={`luz bg-danger ${luzActiva === "red" ? "sombra-activa" : ""}`} onClick={() => setLuz("red")}></div>
					<div className={`luz bg-warning ${luzActiva === "yellow" ? "sombra-activa" : ""}`} onClick={() => setLuz("yellow")}></div>
					<div className={`luz bg-success ${luzActiva === "green" ? "sombra-activa" : ""}`} onClick={() => setLuz("green")}></div>
					{bonusActivo && (<div className={`luz luz-purple ${luzActiva === "luz-purple" ? "sombra-activa" : ""}`} onClick={() => setLuz("luz-purple")}></div>)}
				</div>
				<div className="poste"></div>
			</div>
			<div className="text-center mb-4 my-4">
				<button className="btn btn-outline-secondary sm-2 text light" onClick={() => setBonusActivo(!bonusActivo)}> {bonusActivo ? "Ocultar bonus" : "Mostrar bonus"}</button>
			</div>

		</div>

	);
};

export default Home;