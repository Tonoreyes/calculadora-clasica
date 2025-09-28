function agregar(valor) {
  document.getElementById('pantalla').value += valor;
}

function calcular() {
  const pantalla = document.getElementById('pantalla');
  try {
    pantalla.value = eval(pantalla.value);
  } catch {
    pantalla.value = 'Error';
  }
}

function limpiar() {
  document.getElementById('pantalla').value = '';
}
