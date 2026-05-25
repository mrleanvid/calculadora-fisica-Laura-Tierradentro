function mostrarCalculadora() {
    let opciones = document.querySelectorAll('.card');

    opciones.forEach(opcion => {
        opcion.style.display = 'none';
    });

    let seleccion = document.getElementById('opciones').value;

    if (seleccion !== '') {
        document.getElementById(seleccion).style.display = 'block';
    }
}

function calcularVelocidad() {
    let d = parseFloat(document.getElementById('distancia').value);
    let t = parseFloat(document.getElementById('tiempo').value);

    if (isNaN(d) || isNaN(t) || t === 0) {
        document.getElementById('resultadoVelocidad').innerText = 'Ingrese valores válidos';
        return;
    }

    let resultado = d / t;

    document.getElementById('resultadoVelocidad').innerText = `Resultado: ${resultado.toFixed(2)} m/s`;
}

function calcularAceleracion() {
    let dv = parseFloat(document.getElementById('deltaV').value);
    let dt = parseFloat(document.getElementById('deltaT').value);

    if (isNaN(dv) || isNaN(dt) || dt === 0) {
        document.getElementById('resultadoAceleracion').innerText = 'Ingrese valores válidos';
        return;
    }

    let resultado = dv / dt;

    document.getElementById('resultadoAceleracion').innerText = `Resultado: ${resultado.toFixed(2)} m/s²`;
}

function calcularFuerza() {
    let m = parseFloat(document.getElementById('masaF').value);
    let a = parseFloat(document.getElementById('aceleracionF').value);

    if (isNaN(m) || isNaN(a)) {
        document.getElementById('resultadoFuerza').innerText = 'Ingrese valores válidos';
        return;
    }

    let resultado = m * a;

    document.getElementById('resultadoFuerza').innerText = `Resultado: ${resultado.toFixed(2)} N`;
}

function calcularTrabajo() {
    let F = parseFloat(document.getElementById('fuerzaTrabajo').value);
    let d = parseFloat(document.getElementById('distanciaTrabajo').value);
    let angulo = parseFloat(document.getElementById('angulo').value);

    if (isNaN(F) || isNaN(d) || isNaN(angulo)) {
        document.getElementById('resultadoTrabajo').innerText = 'Ingrese valores válidos';
        return;
    }

    let rad = angulo * (Math.PI / 180);
    let resultado = F * d * Math.cos(rad);

    document.getElementById('resultadoTrabajo').innerText = `Resultado: ${resultado.toFixed(2)} J`;
}

function calcularEnergiaCinetica() {
    let m = parseFloat(document.getElementById('masaCinetica').value);
    let v = parseFloat(document.getElementById('velocidadCinetica').value);

    if (isNaN(m) || isNaN(v)) {
        document.getElementById('resultadoCinetica').innerText = 'Ingrese valores válidos';
        return;
    }

    let resultado = 0.5 * m * Math.pow(v, 2);

    document.getElementById('resultadoCinetica').innerText = `Resultado: ${resultado.toFixed(2)} J`;
}

function calcularEnergiaPotencial() {
    let m = parseFloat(document.getElementById('masaPotencial').value);
    let h = parseFloat(document.getElementById('altura').value);

    if (isNaN(m) || isNaN(h)) {
        document.getElementById('resultadoPotencial').innerText = 'Ingrese valores válidos';
        return;
    }

    let resultado = m * 9.81 * h;

    document.getElementById('resultadoPotencial').innerText = `Resultado: ${resultado.toFixed(2)} J`;
}

function calcularDensidad() {
    let m = parseFloat(document.getElementById('masaDensidad').value);
    let v = parseFloat(document.getElementById('volumen').value);

    if (isNaN(m) || isNaN(v) || v === 0) {
        document.getElementById('resultadoDensidad').innerText = 'Ingrese valores válidos';
        return;
    }

    let resultado = m / v;

    document.getElementById('resultadoDensidad').innerText = `Resultado: ${resultado.toFixed(2)} kg/m³`;
}

function calcularPresion() {
    let F = parseFloat(document.getElementById('fuerzaPresion').value);
    let A = parseFloat(document.getElementById('area').value);

    if (isNaN(F) || isNaN(A) || A === 0) {
        document.getElementById('resultadoPresion').innerText = 'Ingrese valores válidos';
        return;
    }

    let resultado = F / A;

    document.getElementById('resultadoPresion').innerText = `Resultado: ${resultado.toFixed(2)} Pa`;
}

function calcularCarga() {
    let I = parseFloat(document.getElementById('corriente').value);
    let t = parseFloat(document.getElementById('tiempoCarga').value);

    if (isNaN(I) || isNaN(t)) {
        document.getElementById('resultadoCarga').innerText = 'Ingrese valores válidos';
        return;
    }

    let resultado = I * t;

    document.getElementById('resultadoCarga').innerText = `Resultado: ${resultado.toFixed(2)} C`;
}

function calcularOhm() {
    let I = parseFloat(document.getElementById('corrienteOhm').value);
    let R = parseFloat(document.getElementById('resistencia').value);

    if (isNaN(I) || isNaN(R)) {
        document.getElementById('resultadoOhm').innerText = 'Ingrese valores válidos';
        return;
    }

    let resultado = I * R;

    document.getElementById('resultadoOhm').innerText = `Resultado: ${resultado.toFixed(2)} V`;
}
