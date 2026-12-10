import { getFromLocalStorage, clearLocalStorage } from "./storage/storage.js";
import { RenderCart } from "./cart.js";

export function RenderCheckout() {
    const container = document.querySelector('#checkout-container');
    const cart = getFromLocalStorage();

    if (cart.length === 0) {
        container.innerHTML = `<p class="text-muted text-center">No hay productos para finalizar la compra.</p>`;
        return;
    }

    let subtotal = 0;
    const itemsHtml = cart.map(item => {
        const itemTotal = item.price * item.qtty;
        subtotal += itemTotal;
        return `
            <div class="d-flex align-items-start gap-3 border-bottom py-2">
                <img src="${item.image}" alt="${item.title}" style="width: 52px; height: 52px; object-fit: contain;">
                <div class="flex-grow-1" style="min-width: 0;">
                    <div class="small text-truncate">${item.title}</div>
                    <div class="text-secondary small">Cantidad: ${item.qtty}</div>
                </div>
                <div class="fw-semibold small">USD $${itemTotal.toFixed(2)}</div>
            </div>
        `;
    }).join('');

    container.innerHTML = `
    <div class="row g-4">
      <div class="col-lg-7">
        <div class="d-flex align-items-center gap-2 mb-3">
          <span class="badge text-bg-dark rounded-pill" id="stepBadge1">1</span>
          <span class="fw-semibold">Datos y entrega</span>
          <span class="text-secondary mx-2">-</span>
          <span class="badge text-bg-secondary rounded-pill" id="stepBadge2">2</span>
          <span class="text-secondary">Pago</span>
        </div>

        <div id="checkoutStep1">
          <div class="border rounded-3 p-3 mb-3">
            <h6 class="mb-3">Datos de contacto</h6>
            <label class="form-label small" for="coEmail">E-mail</label>
            <input class="form-control" id="coEmail" type="email" placeholder="tuemail@ejemplo.com">
          </div>

          <div class="border rounded-3 p-3 mb-3">
            <h6 class="mb-3">Datos del destinatario</h6>
            <div class="row g-2">
              <div class="col-md-6">
                <label class="form-label small" for="coName">Nombre</label>
                <input class="form-control" id="coName" type="text" placeholder="Tu nombre">
              </div>
              <div class="col-md-6">
                <label class="form-label small" for="coLastName">Apellido</label>
                <input class="form-control" id="coLastName" type="text" placeholder="Tu apellido">
              </div>
              <div class="col-md-6">
                <label class="form-label small" for="coPhone">Teléfono</label>
                <input class="form-control" id="coPhone" type="tel" placeholder="+54 11 ...">
              </div>
              <div class="col-md-6">
                <label class="form-label small" for="coZip">Código Postal</label>
                <input class="form-control" id="coZip" type="text" placeholder="Ej: 8300">
              </div>
              <div class="col-md-8">
                <label class="form-label small" for="coStreet">Calle</label>
                <input class="form-control" id="coStreet" type="text" placeholder="Calle">
              </div>
              <div class="col-md-4">
                <label class="form-label small" for="coNumber">Número</label>
                <input class="form-control" id="coNumber" type="text" placeholder="Número">
              </div>
              <div class="col-md-6">
                <label class="form-label small" for="coCity">Ciudad</label>
                <input class="form-control" id="coCity" type="text" placeholder="Ciudad">
              </div>
              <div class="col-md-6">
                <label class="form-label small" for="coProvince">Provincia</label>
                <input class="form-control" id="coProvince" type="text" placeholder="Provincia">
              </div>
            </div>
          </div>

          <div class="d-flex justify-content-end gap-2">
            <button class="btn btn-danger text-white" id="cancelCheckoutBtn1">Cancelar compra</button>
            <button class="btn btn-dark" id="goToPaymentBtn">Continuar al pago</button>
          </div>
        </div>

        <div id="checkoutStep2" class="d-none">
          <div class="border rounded-3 p-3 mb-3">
            <h6 class="mb-3">Medio de pago</h6>

            <div class="form-check border rounded p-3 mb-2">
              <input class="form-check-input" type="radio" name="paymentMethod" id="payCard" value="Tarjeta de crédito/débito" checked>
              <label class="form-check-label w-100" for="payCard">
                <div class="d-flex justify-content-between">
                  <span class="fw-semibold">Tarjeta de crédito / débito</span>
                  <span class="text-secondary small">Visa, Master, Amex</span>
                </div>
              </label>
            </div>

            <div class="form-check border rounded p-3 mb-2">
              <input class="form-check-input" type="radio" name="paymentMethod" id="payMp" value="Mercado Pago">
              <label class="form-check-label w-100" for="payMp">
                <div class="d-flex justify-content-between">
                  <span class="fw-semibold">Mercado Pago</span>
                  <span class="text-secondary small">Dinero en cuenta / cuotas</span>
                </div>
              </label>
            </div>

            <div class="form-check border rounded p-3 mb-2">
              <input class="form-check-input" type="radio" name="paymentMethod" id="payTransfer" value="Transferencia bancaria">
              <label class="form-check-label w-100" for="payTransfer">
                <div class="d-flex justify-content-between">
                  <span class="fw-semibold">Transferencia bancaria</span>
                  <span class="text-secondary small">10% de descuento (ejemplo)</span>
                </div>
              </label>
            </div>

            <div class="form-check border rounded p-3">
              <input class="form-check-input" type="radio" name="paymentMethod" id="payCash" value="Efectivo al retirar">
              <label class="form-check-label w-100" for="payCash">
                <div class="d-flex justify-content-between">
                  <span class="fw-semibold">Efectivo</span>
                  <span class="text-secondary small">Pago al retirar</span>
                </div>
              </label>
            </div>
          </div>

          <div id="cardFields" class="border rounded-3 p-3 mb-3">
            <h6 class="mb-3">Datos de la tarjeta</h6>
            <div class="row g-2">
              <div class="col-12">
                <label class="form-label small" for="cardNumber">Número de tarjeta</label>
                <input class="form-control" id="cardNumber" type="text" placeholder="0000 0000 0000 0000">
              </div>
              <div class="col-md-6">
                <label class="form-label small" for="cardName">Nombre del titular</label>
                <input class="form-control" id="cardName" type="text" placeholder="Como figura en la tarjeta">
              </div>
              <div class="col-md-3">
                <label class="form-label small" for="cardExp">Vencimiento</label>
                <input class="form-control" id="cardExp" type="text" placeholder="MM/AA">
              </div>
              <div class="col-md-3">
                <label class="form-label small" for="cardCvv">CVV</label>
                <input class="form-control" id="cardCvv" type="text" placeholder="123">
              </div>
            </div>
          </div>

          <div class="d-flex justify-content-between gap-2">
            <div class="d-flex gap-2">
              <button class="btn btn-outline-dark" id="backToDataBtn">Volver</button>
              <button class="btn btn-danger text-white" id="cancelCheckoutBtn2">Cancelar compra</button>
            </div>
            <button class="btn btn-success" id="confirmOrderBtn">Realizar pedido</button>
          </div>
          <div id="checkoutMessage" class="mt-3"></div>
        </div>
      </div>

      <div class="col-lg-5">
        <div class="border rounded-3 p-3 bg-body-tertiary">
          <h6 class="mb-3">Resumen de compra</h6>
          ${itemsHtml}
          <div class="d-flex justify-content-between mt-3">
            <span>Subtotal</span>
            <span>USD $${subtotal.toFixed(2)}</span>
          </div>
          <div class="d-flex justify-content-between">
            <span>Costo de envío</span>
            <span class="text-success">Gratis</span>
          </div>
          <hr>
          <div class="d-flex justify-content-between fw-bold fs-5">
            <span>Total</span>
            <span>USD $${subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>`;

    bindCheckoutEvents();
}

function bindCheckoutEvents() {
    const goToPaymentBtn = document.querySelector('#goToPaymentBtn');
    const backToDataBtn = document.querySelector('#backToDataBtn');
    const confirmOrderBtn = document.querySelector('#confirmOrderBtn');
    const cancelCheckoutBtn1 = document.querySelector('#cancelCheckoutBtn1');
    const cancelCheckoutBtn2 = document.querySelector('#cancelCheckoutBtn2');
    const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');

    const cancelCheckout = () => {
        window.dispatchEvent(new CustomEvent('cancel-checkout'));
    };

    cancelCheckoutBtn1.addEventListener('click', cancelCheckout);
    cancelCheckoutBtn2.addEventListener('click', cancelCheckout);

    goToPaymentBtn.addEventListener('click', () => {
        const email = document.querySelector('#coEmail').value.trim();
        const name = document.querySelector('#coName').value.trim();
        if (!email || !name) {
            showCheckoutMessage('Completá al menos tu email y nombre para continuar.', 'warning');
            return;
        }
        document.querySelector('#checkoutStep1').classList.add('d-none');
        document.querySelector('#checkoutStep2').classList.remove('d-none');
        document.querySelector('#stepBadge1').className = 'badge text-bg-secondary rounded-pill';
        document.querySelector('#stepBadge2').className = 'badge text-bg-dark rounded-pill';
        showCheckoutMessage('', '');
    });

    backToDataBtn.addEventListener('click', () => {
        document.querySelector('#checkoutStep2').classList.add('d-none');
        document.querySelector('#checkoutStep1').classList.remove('d-none');
        document.querySelector('#stepBadge1').className = 'badge text-bg-dark rounded-pill';
        document.querySelector('#stepBadge2').className = 'badge text-bg-secondary rounded-pill';
    });

    paymentRadios.forEach(r => {
        r.addEventListener('change', () => {
            const cardFields = document.querySelector('#cardFields');
            if (document.querySelector('#payCard').checked) {
                cardFields.classList.remove('d-none');
            } else {
                cardFields.classList.add('d-none');
            }
        });
    });

    confirmOrderBtn.addEventListener('click', () => {
        const method = document.querySelector('input[name="paymentMethod"]:checked').value;
        clearLocalStorage();
        RenderCart();
        showCheckoutMessage(`¡Pedido realizado con éxito! Método de pago: <strong>${method}</strong>. Te contactaremos por email.`, 'success');
        confirmOrderBtn.disabled = true;
        backToDataBtn.disabled = true;
    });
}

function showCheckoutMessage(message, type) {
    const box = document.querySelector('#checkoutMessage');
    if (!message) {
        box.innerHTML = '';
        return;
    }
    box.innerHTML = `<div class="alert alert-${type} mb-0" role="alert">${message}</div>`;
}