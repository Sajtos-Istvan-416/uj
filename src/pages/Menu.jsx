import 'bootstrap/dist/css/bootstrap.min.css'

export default function Menu() {
    return (

        <div className="app">
            <div className='container'>

                {/* SAROK DÍSZEK */}
                <img src="../src/kepek/balfelso.png" className="sarok bal-felso" />
                <img src="../src/kepek/jobbfelso.png" className="sarok jobb-felso" />
                <img src="../src/kepek/balalso.png" className="sarok bal-also" />
                <img src="../src/kepek/jobbalso.png" className="sarok jobb-also" />

                {/* FŐ GRID */}
                <div className=" d-flex justify-content-center" >

                    <div className="d-flex flex-column mt-5">

                        {/* OSZLOP */}
                        <a href="/start"><button className="btn2">Huszonegy</button></a>
                        <a href="/start1"><button className="btn2">Makaó</button></a>
                        <a href="/start2"><button className="btn2">Zsír</button></a>
                        <a href="/start3"><button className="btn2">Fájer</button></a>
                        <a href="/start4"><button className="btn2">Snapszter</button></a>
                        <a href="/start5"><button className="btn2">Lórum</button></a>
                        <button className="btn2">Beállítások</button>
                        <div className="d-flex justify-content-center">
                            <a href="/profile"><img className="rounded-circle border border-5 border-danger " style={{ width: 200 }} src="../src/kepek/user.jpg" alt="" /></a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )

}