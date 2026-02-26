import { useState } from "react";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css'
import { useNavigate } from "react-router-dom";

import Input from "../components/Input"
import { profile } from "../api";

const games = ["Huszonegy", "Makao", "Snapszer", "Zsír", "Lórum", "Fájer"];

export default function Profile() {
  const navigate = useNavigate();
  const [selectedGame, setSelectedGame] = useState(null);

  const [email, setEmail] = useState('')
  const [user_name, setUsername] = useState('')
  const [psw, setpsw] = useState('')

  const [hiba, setHiba] = useState('')
  const [uzenet, setUzenet] = useState('')

  async function onReg() {
    setHiba('');
    setUzenet('');

    if (!email || !user_name || !psw) {
      return setHiba('Minden mezőt tölts ki!');
    }

    try {
      const data = await profile(user_name, psw, email);

      if (data.error) {
        return setHiba(data.error);
      }

      setUzenet(data.message);

      // ✅ CSAK SIKER ESETÉN NAVIGÁL
      navigate("/menu");

    } catch (err) {
      setHiba('Nem sikerült kapcsolódni a backendhez.');
      console.log(err);
    }
  }


  return (
    <div className="app">

      {/* SAROK DÍSZEK */}
      <img src="./src/kepek/balfelso.png" className="sarok bal-felso" />
      <img src="./src/kepek/jobbfelso.png" className="sarok jobb-felso" />
      <img src="./src/kepek/balalso.png" className="sarok bal-also" />
      <img src="./src/kepek/jobbalso.png" className="sarok jobb-also" />

      <div className="container">

        <div className="content-wrapper">

          {/* BAL OLDAL */}
          <div className="form">

            {hiba && <div className="hiba_uzi">{hiba}</div>}
            {uzenet && <div className="jo_uzi">{uzenet}</div>}

            <Input label='Felhasználó név' type='text' value={user_name} setValue={setUsername} placeholder='Felhasználónév' />

            <Input label='E-mail' type='email' value={email} setValue={setEmail} placeholder='email.email@gmail.com' />

            <Input label='Jelszó' type='psw' value={psw} setValue={setpsw} placeholder='******' />

            <button className="btn1" onClick={onReg}>
              Regisztráció
            </button>

          </div>

          {/* JOBB OLDAL */}
          <div className="games">
            <h3>Kedvenc magyar kártyajátékod:</h3>

            <div className="games-grid">
              {games.map((game) => (
                <button
                  key={game}
                  className={`game ${selectedGame === game ? "active" : ""}`}
                  onClick={() => setSelectedGame(game)}
                >
                  {game}
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}