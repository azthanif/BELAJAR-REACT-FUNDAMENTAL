import { useState } from "react";


function LampuSuhu() {
    const [Lampu, setLampu] = useState(false);
    const ubahNyalaLampu = (event) => {
        console.log("Tombol lampu ditekan");
        setLampu(!Lampu);
    }

    const [suhu, setSuhu] = useState(1);
    const tambahSuhu = (event) => {
        setSuhu(suhu+1);
        console.log(`suhu saat ini: ${suhu}`);
    }
    const kurangiSuhu = (event) => {
        setSuhu(suhu-1);
    }


    return(
        <div>
            <h2>Soal 1: Lampu dan suhu</h2>
            <div>
                <p>Lampu saat ini: {Lampu ? "Menyala" : "Mati"}</p>
                <button onClick={ubahNyalaLampu}>Saklar Lampu</button>
            </div>
            <hr />
            <div>
                <p>suhu saat ini adalah: {suhu}</p>
                {suhu > 30 && <p style={{color: 'red'}}>Suhu terlalu panas!</p>}
                <button onClick={tambahSuhu}>Tambah +1 derajat suhu</button>
                <button onClick={kurangiSuhu}>Kurangi -1 derajat suhu suhu</button>
            </div>
        </div>

    )
}

export default LampuSuhu;