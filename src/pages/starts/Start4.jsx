import { useState } from "react";

export default function Start4() {
    return (

        <div className="app">

            {/* SAROK DÍSZEK */}
            <img src="../src/kepek/balfelso.png" className="sarok bal-felso" />
            <img src="../src/kepek/jobbfelso.png" className="sarok jobb-felso" />
            <img src="../src/kepek/balalso.png" className="sarok bal-also" />
            <img src="../src/kepek/jobbalso.png" className="sarok jobb-also" />

            {/* FŐ GRID */}
            <div className="container">

                <div className="row">
                    <h1 className="cim">Snapszter</h1>

                    {/* JOBB OSZLOP */}
                    <div className=" d-flex justify-content-center" >

                        <div className="d-flex flex-column mt-5">

                            {/* OSZLOP */}
                            <button className="btn3">Mehet!</button>
                            <a href="/gamerule5"><button className="btn3">Játékszabály</button></a>
                            <label className="label2">10 <img className="kep2" src="../src/kepek/sziv.avif" alt="" /></label>
                            <label className="label2">Pontszám: 0 <img className="kep2" src="../src/kepek/kupa.png" alt="" /></label>
                            <a href="/menu"><button className="btn3">Fő menü</button></a>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}