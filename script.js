// Carrito simple con persistencia localStorage
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
let total = parseFloat(localStorage.getItem('total')) || 0;

function actualizarBadge() {
  const badgeElems = document.querySelectorAll('#carrito');
  badgeElems.forEach(el => el.textContent = '🛒 (' + carrito.length + ')');
}

function agregarAlCarrito(nombre, precio) {
  carrito.push({nombre, precio});
  total += precio;
  localStorage.setItem('carrito', JSON.stringify(carrito));
  localStorage.setItem('total', total);
  actualizarBadge();
  // pequeño feedback
  alert(nombre + ' agregado al carrito ✨');
}

function abrirCarrito() {
  const modal = document.getElementById('modal-carrito');
  const lista = document.getElementById('lista-carrito');
  const totalSpan = document.getElementById('total');
  lista.innerHTML = '';
  carrito.forEach((item, idx) => {
    const li = document.createElement('li');
    li.textContent = item.nombre + ' - $' + item.precio;
    // botón eliminar por item
    const btn = document.createElement('button');
    btn.textContent = 'Eliminar';
    btn.style.marginLeft = '8px';
    btn.onclick = () => { eliminarItem(idx); };
    li.appendChild(btn);
    lista.appendChild(li);
  });
  totalSpan.textContent = total.toFixed(2);
  modal.style.display = 'flex';
}

function cerrarCarrito() {
  const modal = document.getElementById('modal-carrito');
  modal.style.display = 'none';
}

function vaciarCarrito() {
  carrito = [];
  total = 0;
  localStorage.removeItem('carrito');
  localStorage.removeItem('total');
  actualizarBadge();
  cerrarCarrito();
}

function eliminarItem(index) {
  if (index >= 0 && index < carrito.length) {
    total -= carrito[index].precio;
    carrito.splice(index, 1);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    localStorage.setItem('total', total);
    abrirCarrito(); // refresh modal
    actualizarBadge();
  }
}

// contacto simple (simulado)
function enviarMensaje(e) {
  e.preventDefault();
  document.getElementById('confirm').style.display = 'block';
  setTimeout(()=>{ document.getElementById('confirm').style.display = 'none'; }, 3000);
  document.getElementById('contacto-form').reset();
}

// inicializar badge al cargar
document.addEventListener('DOMContentLoaded', actualizarBadge);
