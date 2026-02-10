import { useEffect, useState } from "react";
import "./App.css";
import Eu from "./assets/image.png";

function App() {
	const messageSource =
		"Dragă Andreea,\n\ndeși nu ai încotro, aș vrea să te întreb... Vrei să fi valentina mea și acest an?";
	const [typedMessage, setTypedMessage] = useState("");
	const [imgVisible, setVisible] = useState(false);
  const [yes, setYes] = useState(false);

	useEffect(() => {
		let i = 0;
		let timeoutId, timeoutId2;

		const type = () => {
			if (i <= messageSource.length) {
				setTypedMessage(messageSource.substring(0, i));
				const delay = messageSource.at(i) === " " ? 150 : 100;
				i++;
				timeoutId = setTimeout(type, delay);
			}
		};

		const show = () => {
			timeoutId2 = setTimeout(() => {
				setVisible(true);
			}, 12 * 1000);
		};

		type();
		show();

		return () => {
			clearTimeout(timeoutId);
			clearTimeout(timeoutId2);
		};
	}, [messageSource]);

	return (
		<>
			<div className="main-ct">
				{imgVisible && <img className={yes ? "end" : null} src={Eu} />}
        {yes && <p>YEEEY! <br/>Ne vedem atunci :3</p>}
				<p className={yes ? "hide" : null}>{typedMessage}</p>
				{imgVisible && <span className={yes ? "yes hide" : null} onClick={() => {setYes(true)}}>YES!</span>}
				{imgVisible && <span className={yes ? "hell-nah hide" : null} onClick={(ev) => {
          const currentSize = parseInt(ev.currentTarget.style.fontSize) || 16; 
          ev.currentTarget.style.fontSize = `${currentSize - 5}px`;}}>HELL NAH!</span> }
			</div>
		</>
	);
}

export default App;
