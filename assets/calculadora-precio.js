(() => {
  // Tarifa pública de Fortius (backend/src/config/precioFortius.js).
  const cuotaMinima = 30000;
  const tramos = [
    { hasta: 40, cuotas: 2, etiqueta: 'Hasta 40 alumnos' },
    { hasta: 80, cuotas: 3, etiqueta: 'De 41 a 80 alumnos' },
    { hasta: 120, cuotas: 4, etiqueta: 'De 81 a 120 alumnos' },
    { hasta: 150, cuotas: 5, etiqueta: 'De 121 a 150 alumnos' },
    { hasta: Infinity, cuotas: 6, etiqueta: 'Más de 150 alumnos' },
  ];
  const pesos = new Intl.NumberFormat('es-AR');
  const moneda = (monto) => '$' + pesos.format(monto) + ' ARS';
  const alumnos = document.getElementById('calculo-alumnos');
  const referencia = document.getElementById('calculo-cuota');
  const turnos = document.getElementById('calculo-turnos');
  const total = document.getElementById('calculo-total');
  const desglose = document.getElementById('calculo-desglose');
  const tituloInicial = total.textContent;
  const ayudaInicial = desglose.textContent;

  function actualizar() {
    const cantidad = alumnos.valueAsNumber;
    const valor = referencia.valueAsNumber;
    const datosValidos = alumnos.validity.valid && referencia.validity.valid
      && Number.isSafeInteger(cantidad) && Number.isSafeInteger(valor);

    if (!datosValidos) {
      total.textContent = tituloInicial;
      desglose.textContent = ayudaInicial;
      return;
    }

    const tramo = tramos.find(({ hasta }) => cantidad <= hasta);
    const cuota = Math.max(valor, cuotaMinima);
    const adicionalTurnos = turnos.checked ? cuota : 0;
    const monto = cuota * tramo.cuotas + adicionalTurnos;
    if (!Number.isSafeInteger(monto)) {
      total.textContent = tituloInicial;
      desglose.textContent = 'Ingresá un precio menor para calcular el total.';
      return;
    }

    const detalle = [
      tramo.etiqueta + ' · ' + tramo.cuotas + ' cuotas',
      moneda(cuota) + ' por cuota' + (valor < cuotaMinima ? ' (piso aplicado)' : ''),
    ];
    if (turnos.checked) detalle.push('Turnos y horarios +' + moneda(adicionalTurnos));
    total.textContent = moneda(monto) + ' por mes';
    desglose.textContent = detalle.join(' · ');
  }

  alumnos.addEventListener('input', actualizar);
  referencia.addEventListener('input', actualizar);
  turnos.addEventListener('change', actualizar);
  window.addEventListener('pageshow', actualizar);
  actualizar();
})();
