// Core data: initial menu with images from the web
const initialMenu = [
  {
    id: "dosa",
    name: "Masala Dosa",
    category: "Breakfast",
    price: 70,
    image:
      "https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg",
  },
  {
    id: "idly",
    name: "Idly (2 pcs)",
    category: "Breakfast",
    price: 40,
    image:
      "https://images.pexels.com/photos/14386769/pexels-photo-14386769.jpeg",
  },
  {
    id: "pongal",
    name: "Ven Pongal",
    category: "Breakfast",
    price: 55,
    image:
      "https://images.pexels.com/photos/5864609/pexels-photo-5864609.jpeg",
  },
  {
    id: "poori",
    name: "Poori (2 pcs)",
    category: "Breakfast",
    price: 60,
    image:
      "https://images.pexels.com/photos/18601969/pexels-photo-18601969/free-photo-of-bread-and-dishes-on-table.jpeg",
  },
  {
    id: "vada",
    name: "Medu Vada (2 pcs)",
    category: "Tiffin",
    price: 45,
    image:
      "https://images.pexels.com/photos/19264355/pexels-photo-19264355/free-photo-of-crispy-delicious-breaded-and-fried-doughnutfritters-on-plate.jpeg",
  },
  {
    id: "coffee",
    name: "Filter Coffee",
    category: "Beverage",
    price: 30,
    image:
      "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg",
  },
  {
    id: "tea",
    name: "Masala Tea",
    category: "Beverage",
    price: 25,
    image:
      "https://images.pexels.com/photos/333523/pexels-photo-333523.jpeg",
  },
  {
    id: "idiyappam",
    name: "Idiyappam (3 pcs)",
    category: "Tiffin",
    price: 55,
    image:
      "https://images.pexels.com/photos/13063370/pexels-photo-13063370.jpeg",
  },
  {
    id: "chappathi",
    name: "Chappathi (2 pcs)",
    category: "Tiffin",
    price: 60,
    image:
      "https://images.pexels.com/photos/6542792/pexels-photo-6542792.jpeg",
  },
  {
    id: "veg-biryani",
    name: "Veg Biryani",
    category: "Rice",
    price: 120,
    image:
      "https://images.pexels.com/photos/1487511/pexels-photo-1487511.jpeg",
  },
  {
    id: "mutton-biryani",
    name: "Mutton Biryani",
    category: "Rice",
    price: 220,
    image:
      "https://images.pexels.com/photos/2070863/pexels-photo-2070863.jpeg",
  },
  {
    id: "chicken-biryani",
    name: "Chicken Biryani",
    category: "Rice",
    price: 180,
    image:
      "https://images.pexels.com/photos/4106483/pexels-photo-4106483.jpeg",
  },
  {
    id: "omelette",
    name: "Egg Omelette",
    category: "Others",
    price: 35,
    image:
      "https://images.pexels.com/photos/870773/pexels-photo-870773.jpeg",
  },
];

// State
let menuItems = [];
let cart = [];
let salesReport = [];

// DOM elements
const menuGrid = document.getElementById("menuGrid");
const cartItemsEl = document.getElementById("cartItems");
const subtotalAmountEl = document.getElementById("subtotalAmount");
const taxAmountEl = document.getElementById("taxAmount");
const totalAmountEl = document.getElementById("totalAmount");
const clearCartBtn = document.getElementById("clearCartBtn");
const payNowBtn = document.getElementById("payNowBtn");
const printInvoiceBtn = document.getElementById("printInvoiceBtn");
const adminTableBody = document.getElementById("adminTableBody");
const salesTableBody = document.getElementById("salesTableBody");
const totalOrdersEl = document.getElementById("totalOrders");
const totalRevenueEl = document.getElementById("totalRevenue");
const averageOrderEl = document.getElementById("averageOrder");
const clearSalesBtn = document.getElementById("clearSalesBtn");

// Admin form elements
const menuForm = document.getElementById("menuForm");
const editingIdInput = document.getElementById("editingId");
const itemNameInput = document.getElementById("itemName");
const itemPriceInput = document.getElementById("itemPrice");
const itemCategorySelect = document.getElementById("itemCategory");
const itemImageUrlInput = document.getElementById("itemImageUrl");
const resetFormBtn = document.getElementById("resetFormBtn");
const saveMenuItemBtn = document.getElementById("saveMenuItemBtn");

// Invoice elements
const invoiceSection = document.getElementById("invoiceSection");
const invoiceDateEl = document.getElementById("invoiceDate");
const invoiceBodyEl = document.getElementById("invoiceBody");
const invoiceSubtotalEl = document.getElementById("invoiceSubtotal");
const invoiceTaxEl = document.getElementById("invoiceTax");
const invoiceTotalEl = document.getElementById("invoiceTotal");

// Utility
function formatCurrency(amount) {
  return `₹${amount.toFixed(2)}`;
}

function scrollToMenu() {
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}
window.scrollToMenu = scrollToMenu;

function loadMenu() {
  const stored = localStorage.getItem("restaurantMenu");
  if (stored) {
    try {
      menuItems = JSON.parse(stored);
    } catch {
      menuItems = [...initialMenu];
    }
  } else {
    menuItems = [...initialMenu];
  }
}

function saveMenu() {
  localStorage.setItem("restaurantMenu", JSON.stringify(menuItems));
}

function loadSalesReport() {
  const stored = localStorage.getItem("salesReport");
  if (stored) {
    try {
      salesReport = JSON.parse(stored);
    } catch {
      salesReport = [];
    }
  } else {
    salesReport = [];
  }
}

function saveSalesReport() {
  localStorage.setItem("salesReport", JSON.stringify(salesReport));
}

// RENDER MENU (READ)
function renderMenu() {
  menuGrid.innerHTML = "";
  if (!menuItems.length) {
    menuGrid.innerHTML =
      '<p style="color: var(--muted); font-size:0.9rem;">No menu items. Add using the CRUD form below.</p>';
    return;
  }

  menuItems.forEach((item) => {
    const div = document.createElement("div");
    div.className = "menu-item";
    div.innerHTML = `
      <span class="menu-item-badge">${item.category}</span>
      <img src="${item.image || ""}" alt="${item.name}" onerror="this.src='https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg';" />
      <div class="menu-item-body">
        <div class="menu-item-info">
          <p class="menu-item-name" title="${item.name}">${item.name}</p>
          <p class="menu-item-category">${item.category}</p>
        </div>
        <span class="menu-item-price">${formatCurrency(item.price)}</span>
      </div>
    `;
    div.addEventListener("click", () => addToCart(item.id));
    menuGrid.appendChild(div);
  });
}

// CART OPERATIONS
function addToCart(itemId) {
  const item = menuItems.find((m) => m.id === itemId);
  if (!item) return;

  const existing = cart.find((c) => c.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      qty: 1,
    });
  }
  renderCart();
}

function updateCartQty(itemId, delta) {
  const entry = cart.find((c) => c.id === itemId);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    cart = cart.filter((c) => c.id !== itemId);
  }
  renderCart();
}

function removeCartItem(itemId) {
  cart = cart.filter((c) => c.id !== itemId);
  renderCart();
}

function clearCart() {
  if (!cart.length) return;
  cart = [];
  renderCart();
}

function computeTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * 0.03;
  const total = subtotal + tax;
  return { subtotal, tax, total };
}

function renderCart() {
  cartItemsEl.innerHTML = "";

  if (!cart.length) {
    cartItemsEl.classList.add("empty");
    cartItemsEl.innerHTML =
      '<p class="empty-text">Your cart is empty. Start by adding some dishes!</p>';
  } else {
    cartItemsEl.classList.remove("empty");
    cart.forEach((item) => {
      const div = document.createElement("div");
      div.className = "cart-row";
      const lineTotal = item.price * item.qty;
      div.innerHTML = `
        <div>
          <div class="cart-name">${item.name}</div>
          <div class="cart-meta">₹${item.price} each</div>
        </div>
        <div>
          <div class="cart-qty-controls">
            <button type="button" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button type="button" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="remove-line-btn">Remove</button>
        </div>
        <div class="cart-line-total">
          ${formatCurrency(lineTotal)}
        </div>
      `;
      const [minusBtn, plusBtn] = div.querySelectorAll(
        ".cart-qty-controls button"
      );
      const removeBtn = div.querySelector(".remove-line-btn");
      minusBtn.addEventListener("click", () => updateCartQty(item.id, -1));
      plusBtn.addEventListener("click", () => updateCartQty(item.id, 1));
      removeBtn.addEventListener("click", () => removeCartItem(item.id));
      cartItemsEl.appendChild(div);
    });
  }

  const { subtotal, tax, total } = computeTotals();
  subtotalAmountEl.textContent = formatCurrency(subtotal);
  taxAmountEl.textContent = formatCurrency(tax);
  totalAmountEl.textContent = formatCurrency(total);

  const hasItems = cart.length > 0;
  clearCartBtn.disabled = !hasItems;
  payNowBtn.disabled = !hasItems;
  printInvoiceBtn.disabled = !hasItems;
}

// BILLING / PAY / INVOICE
function handlePayNow() {
  if (!cart.length) return;
  const { subtotal, tax, total } = computeTotals();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const saleEntry = {
    id: `sale-${Date.now()}`,
    timestamp: new Date().toLocaleString(),
    items: totalItems,
    subtotal,
    tax,
    total,
  };

  salesReport.unshift(saleEntry);
  saveSalesReport();
  renderSalesReport();

  alert(`Demo payment of ${formatCurrency(total)} recorded locally. No money was transferred.`);

  cart = [];
  renderCart();
}

function openInvoice() {
  const { subtotal, tax, total } = computeTotals();
  if (!total) return;

  invoiceBodyEl.innerHTML = "";
  cart.forEach((item, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.name}</td>
      <td>${item.qty}</td>
      <td>${formatCurrency(item.price)}</td>
      <td>${formatCurrency(item.price * item.qty)}</td>
    `;
    invoiceBodyEl.appendChild(tr);
  });

  invoiceSubtotalEl.textContent = formatCurrency(subtotal);
  invoiceTaxEl.textContent = formatCurrency(tax);
  invoiceTotalEl.textContent = formatCurrency(total);
  invoiceDateEl.textContent = `Date: ${new Date().toLocaleString()}`;

  invoiceSection.classList.remove("hidden");

  setTimeout(() => {
    window.print();
    invoiceSection.classList.add("hidden");
  }, 200);
}

// ADMIN CRUD
function resetForm() {
  editingIdInput.value = "";
  itemNameInput.value = "";
  itemPriceInput.value = "";
  itemCategorySelect.value = "Breakfast";
  itemImageUrlInput.value = "";
  saveMenuItemBtn.textContent = "Save Item";
}

function upsertMenuItem(e) {
  e.preventDefault();
  const name = itemNameInput.value.trim();
  const price = Number(itemPriceInput.value);
  const category = itemCategorySelect.value;
  const imageUrl = itemImageUrlInput.value.trim();

  if (!name || !Number.isFinite(price) || price <= 0) return;

  const existingId = editingIdInput.value;
  if (existingId) {
    // UPDATE
    const idx = menuItems.findIndex((m) => m.id === existingId);
    if (idx > -1) {
      menuItems[idx] = {
        ...menuItems[idx],
        name,
        price,
        category,
        image: imageUrl || menuItems[idx].image,
      };
    }
  } else {
    // CREATE
    const id =
      name.toLowerCase().replace(/\s+/g, "-") + "-" + Date.now().toString(36);
    menuItems.push({
      id,
      name,
      category,
      price,
      image:
        imageUrl ||
        "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg",
    });
  }

  saveMenu();
  renderMenu();
  renderAdminTable();
  resetForm();
}

function editMenuItem(id) {
  const item = menuItems.find((m) => m.id === id);
  if (!item) return;
  editingIdInput.value = item.id;
  itemNameInput.value = item.name;
  itemPriceInput.value = item.price;
  itemCategorySelect.value = item.category;
  itemImageUrlInput.value = item.image || "";
  saveMenuItemBtn.textContent = "Update Item";
  document.getElementById("admin").scrollIntoView({ behavior: "smooth" });
}

function deleteMenuItem(id) {
  if (!confirm("Delete this item from the menu?")) return;
  menuItems = menuItems.filter((m) => m.id !== id);
  saveMenu();
  renderMenu();
  renderAdminTable();
}

function renderAdminTable() {
  adminTableBody.innerHTML = "";
  if (!menuItems.length) {
    adminTableBody.innerHTML = `
      <tr>
        <td colspan="5" style="color: var(--muted); font-size:0.86rem;">No items in menu.</td>
      </tr>
    `;
    return;
  }

  menuItems.forEach((item, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.name}</td>
      <td>${item.category}</td>
      <td>${formatCurrency(item.price)}</td>
      <td>
        <div class="table-actions">
          <button type="button" data-action="edit">Edit</button>
          <button type="button" data-action="delete">Delete</button>
        </div>
      </td>
    `;
    const [editBtn, deleteBtn] = tr.querySelectorAll("button");
    editBtn.addEventListener("click", () => editMenuItem(item.id));
    deleteBtn.addEventListener("click", () => deleteMenuItem(item.id));
    adminTableBody.appendChild(tr);
  });
}

function renderSalesReport() {
  if (!salesTableBody) return;
  salesTableBody.innerHTML = "";

  if (!salesReport.length) {
    salesTableBody.innerHTML = `
      <tr class="sales-empty">
        <td colspan="6">No demo sales yet. Complete a simulated bill to see it here.</td>
      </tr>
    `;
  } else {
    salesReport.forEach((sale, index) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${sale.timestamp}</td>
        <td>${sale.items}</td>
        <td>${formatCurrency(sale.subtotal)}</td>
        <td>${formatCurrency(sale.tax)}</td>
        <td>${formatCurrency(sale.total)}</td>
      `;
      salesTableBody.appendChild(tr);
    });
  }

  const totalOrders = salesReport.length;
  const totalRevenue = salesReport.reduce((sum, sale) => sum + sale.total, 0);
  const average = totalOrders ? totalRevenue / totalOrders : 0;

  if (totalOrdersEl) totalOrdersEl.textContent = totalOrders.toString();
  if (totalRevenueEl) totalRevenueEl.textContent = formatCurrency(totalRevenue);
  if (averageOrderEl) averageOrderEl.textContent = formatCurrency(average);
}

function clearSalesReport() {
  if (!salesReport.length) return;
  if (!confirm("Clear all sales history? This cannot be undone.")) return;
  salesReport = [];
  saveSalesReport();
  renderSalesReport();
}

// Init
function init() {
  const yearSpan = document.getElementById("year");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear().toString();

  loadMenu();
  loadSalesReport();
  renderMenu();
  renderAdminTable();
  renderCart();
  renderSalesReport();

  clearCartBtn.addEventListener("click", clearCart);
  payNowBtn.addEventListener("click", handlePayNow);
  printInvoiceBtn.addEventListener("click", openInvoice);
  menuForm.addEventListener("submit", upsertMenuItem);
  resetFormBtn.addEventListener("click", resetForm);
  if (clearSalesBtn) {
    clearSalesBtn.addEventListener("click", clearSalesReport);
  }

  // Close invoice on overlay click (in case it remains open)
  invoiceSection.addEventListener("click", (e) => {
    if (e.target === invoiceSection) {
      invoiceSection.classList.add("hidden");
    }
  });
}

document.addEventListener("DOMContentLoaded", init);


