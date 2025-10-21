const btnPesquisar = document.querySelector(".btnPesquisar");

btnPesquisar.addEventListener("click", () => {
    //const lat = document.querySelector(".inputLat").value;
    //const lon = document.querySelector(".inputLon").value;
    const lat = "22.9068";
    const lon = "43.1729";

    buscarTemperatura(lat, lon);
});

export async function apiTempo(lat, lon) {
    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m`;
        const response = await fetch(url)

        if (!response.ok) {
            console.error("Erro na requisição Fetch: " + response.status);
            return
        }

        const data = await response.json();

        if (data.erro) {
            throw new Error("Nenhum clima encontrado.");
        }

        console.log(data);
        return data
    } catch (err) {
        console.error("Erro ocorreu: " + err);
    }
};

export function buscarHorario() {
    const data = new Date();
    const hora = data.getHours(data);

    console.log(hora);
    return hora;
};

export async function compararHorario(lat, lon) {
    const horaAtual = buscarHorario();

    try {
        const dados = await apiTempo(lat, lon);

        const horariosDia = dados.hourly.time;
        let indice = horariosDia.findIndex(hora => {
            const horaNum = parseInt(hora.split('T')[1].split(':')[0]);
            return horaAtual === horaNum
        });

        return indice
    } catch (err) {
        console.log("Erro" + err);
    }
};

async function buscarTemperatura(lat, lon) {
        const api = await apiTempo(lat, lon);
        const horario = await compararHorario(lat, lon);

    try {
        const temperatura = api.hourly.temperature_2m[horario];

        console.log(temperatura)
        return temperatura
    } catch (err) {
        console.log("Erro" + err);
    }
}