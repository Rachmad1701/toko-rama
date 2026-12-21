// =====================================
// 1. DATA PRODUK
// =====================================

const products = [
    {
        id: 1,
        name: "Buku Tulis",
        category: "Buku",
        price: 5000,
        stock: 20,
        icon: "📒"
    },
    {
        id: 2,
        name: "Pensil 2B",
        category: "Alat Tulis",
        price: 3000,
        stock: 30,
        icon: "✏️"
    },
    {
        id: 3,
        name: "Pulpen",
        category: "Alat Tulis",
        price: 4000,
        stock: 25,
        icon: "🖊️"
    },
    {
        id: 4,
        name: "Penghapus",
        category: "Alat Tulis",
        price: 2000,
        stock: 15,
        icon: "🧽"
    },
    {
        id: 5,
        name: "Penggaris",
        category: "Alat Tulis",
        price: 4000,
        stock: 18,
        icon: "📏"
    },
    {
        id: 6,
        name: "Tas Sekolah",
        category: "Perlengkapan",
        price: 85000,
        stock: 10,
        icon: "🎒"
    }
];


// =====================================
// 2. MENGAMBIL ELEMEN HTML
// =====================================

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");

const subtotalElement = document.getElementById("subtotal");
const discountElement = document.getElementById("discount");
const totalElement = document.getElementById("total");

const searchInput = document.getElementById("searchInput");
const emptyProducts = document.getElementById("emptyProducts");

const checkoutForm = document.getElementById("checkoutForm");
const orderMessage = document.getElementById("orderMessage");

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");


// =====================================
// 3. FORMAT RUPIAH
// =====================================

function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}


// =====================================
// 4. DATA KERANJANG DAN LOCAL STORAGE
// =====================================

function loadCart() {
    try {
        const savedCart = JSON.parse(
            localStorage.getItem("tokoRamaCart")
        );

        if (!Array.isArray(savedCart)) {
            return [];
        }

        return savedCart
            .filter(item => {
                const product = products.find(
                    product => product.id === item.id
                );

                return product &&
                    Number.isInteger(item.qty) &&
                    item.qty > 0 &&
                    item.qty <= product.stock;
            })
            .map(item => ({
                id: item.id,
                qty: item.qty
            }));

    } catch (error) {
        console.error("Gagal membaca keranjang:", error);
        return [];
    }
}

let cart = loadCart();


function saveCart() {
    localStorage.setItem(
        "tokoRamaCart",
        JSON.stringify(cart)
    );
}


// =====================================
// 5. MENAMPILKAN PRODUK
// =====================================

function displayProducts(productData) {
    productList.innerHTML = "";

    if (productData.length === 0) {
        emptyProducts.classList.remove("hidden");
        return;
    }

    emptyProducts.classList.add("hidden");

    productData.forEach(product => {
        const card = document.createElement("article");

        card.className = "product-card";

        const image = document.createElement("div");
        image.className = "product-image";
        image.textContent = product.icon;

        const info = document.createElement("div");
        info.className = "product-info";

        const category = document.createElement("p");
        category.className = "product-category";
        category.textContent = product.category;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = formatRupiah(product.price);

        const stock = document.createElement("p");
        stock.className = "product-stock";
        stock.textContent = `Stok tersedia: ${product.stock}`;

        const button = document.createElement("button");
        button.className = "btn btn-primary";
        button.textContent = "Tambah ke Keranjang";
        button.type = "button";
        button.dataset.id = product.id;
        button.disabled = product.stock === 0;

        info.append(
            category,
            name,
            price,
            stock,
            button
        );

        card.append(image, info);
        productList.appendChild(card);
    });
}


// =====================================
// 6. PENCARIAN PRODUK
// =====================================

searchInput.addEventListener("input", function () {
    const keyword = this.value.toLowerCase().trim();

    const filteredProducts = products.filter(product => {
        return (
            product.name.toLowerCase().includes(keyword) ||
            product.category.toLowerCase().includes(keyword)
        );
    });

    displayProducts(filteredProducts);
});


// =====================================
// 7. MENAMBAHKAN PRODUK KE KERANJANG
// =====================================

function addToCart(productId) {
    const product = products.find(
        item => item.id === productId
    );

    if (!product) {
        return;
    }

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {
        if (existingItem.qty >= product.stock) {
            alert("Jumlah produk sudah mencapai batas stok.");
            return;
        }

        existingItem.qty++;
    } else {
        if (product.stock <= 0) {
            alert("Stok produk habis.");
            return;
        }

        cart.push({
            id: productId,
            qty: 1
        });
    }

    saveCart();
    updateCart();

    alert(`${product.name} berhasil ditambahkan!`);
}


// Event klik tombol tambah produk
productList.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-id]");

    if (!button) {
        return;
    }

    const productId = Number(button.dataset.id);

    addToCart(productId);
});


// =====================================
// 8. MENAMPILKAN KERANJANG
// =====================================

function displayCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        const empty = document.createElement("div");
        empty.className = "cart-empty";
        empty.textContent = "Keranjang belanja masih kosong.";

        cartItems.appendChild(empty);
        return;
    }

    cart.forEach(item => {
        const product = products.find(
            product => product.id === item.id
        );

        if (!product) {
            return;
        }

        const cartItem = document.createElement("article");
        cartItem.className = "cart-item";

        const icon = document.createElement("div");
        icon.className = "cart-item-icon";
        icon.textContent = product.icon;

        const information = document.createElement("div");

        const name = document.createElement("h4");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.className = "cart-item-price";
        price.textContent = formatRupiah(
            product.price * item.qty
        );

        const quantityControls = document.createElement("div");
        quantityControls.className = "quantity-controls";

        const decreaseButton = document.createElement("button");
        decreaseButton.textContent = "-";
        decreaseButton.type = "button";
        decreaseButton.dataset.action = "decrease";
        decreaseButton.dataset.id = product.id;
        decreaseButton.setAttribute(
            "aria-label",
            `Kurangi ${product.name}`
        );

        const quantity = document.createElement("span");
        quantity.textContent = item.qty;

        const increaseButton = document.createElement("button");
        increaseButton.textContent = "+";
        increaseButton.type = "button";
        increaseButton.dataset.action = "increase";
        increaseButton.dataset.id = product.id;
        increaseButton.disabled = item.qty >= product.stock;
        increaseButton.setAttribute(
            "aria-label",
            `Tambah ${product.name}`
        );

        quantityControls.append(
            decreaseButton,
            quantity,
            increaseButton
        );

        information.append(
            name,
            price,
            quantityControls
        );

        const removeButton = document.createElement("button");
        removeButton.className = "remove-button";
        removeButton.textContent = "Hapus";
        removeButton.type = "button";
        removeButton.dataset.action = "remove";
        removeButton.dataset.id = product.id;

        const actionArea = document.createElement("div");
        actionArea.appendChild(removeButton);

        cartItem.append(
            icon,
            information,
            actionArea
        );

        cartItems.appendChild(cartItem);
    });
}


// =====================================
// 9. MENGUBAH JUMLAH DAN MENGHAPUS
// =====================================

function changeQuantity(productId, action) {
    const item = cart.find(
        item => item.id === productId
    );

    const product = products.find(
        product => product.id === productId
    );

    if (!item || !product) {
        return;
    }

    if (action === "increase") {
        if (item.qty < product.stock) {
            item.qty++;
        }
    }

    if (action === "decrease") {
        item.qty--;

        if (item.qty <= 0) {
            cart = cart.filter(
                cartItem => cartItem.id !== productId
            );
        }
    }

    if (action === "remove") {
        cart = cart.filter(
            cartItem => cartItem.id !== productId
        );
    }

    saveCart();
    updateCart();
}


// Event tombol keranjang
cartItems.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const productId = Number(button.dataset.id);
    const action = button.dataset.action;

    changeQuantity(productId, action);
});


// =====================================
// 10. MENGHITUNG SUBTOTAL
// =====================================

function calculateSubtotal() {
    return cart.reduce((total, item) => {
        const product = products.find(
            product => product.id === item.id
        );

        if (!product) {
            return total;
        }

        return total + product.price * item.qty;
    }, 0);
}


// =====================================
// 11. MENGHITUNG DISKON
// =====================================

function calculateDiscount(subtotal) {
    if (subtotal >= 100000) {
        return subtotal * 0.10;
    }

    return 0;
}


// =====================================
// 12. MENGHITUNG TOTAL
// =====================================

function calculateTotal() {
    const subtotal = calculateSubtotal();
    const discount = calculateDiscount(subtotal);

    return {
        subtotal: subtotal,
        discount: discount,
        total: subtotal - discount
    };
}


// =====================================
// 13. MEMPERBARUI TAMPILAN KERANJANG
// =====================================

function updateCart() {
    displayCart();

    const totalQuantity = cart.reduce(
        (total, item) => total + item.qty,
        0
    );

    const calculation = calculateTotal();

    cartCount.textContent = totalQuantity;

    subtotalElement.textContent =
        formatRupiah(calculation.subtotal);

    discountElement.textContent =
        formatRupiah(calculation.discount);

    totalElement.textContent =
        formatRupiah(calculation.total);
}


// =====================================
// 14. CHECKOUT DAN VALIDASI FORM
// =====================================

checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Periksa apakah keranjang kosong
    if (cart.length === 0) {
        alert("Keranjang masih kosong. Silakan pilih produk.");
        return;
    }

    const customerName = document
        .getElementById("customerName")
        .value.trim();

    const customerEmail = document
        .getElementById("customerEmail")
        .value.trim();

    const customerAddress = document
        .getElementById("customerAddress")
        .value.trim();

    // Validasi nama
    if (customerName.length < 3) {
        alert("Nama harus terdiri dari minimal 3 karakter.");
        return;
    }

    // Validasi email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(customerEmail)) {
        alert("Masukkan alamat email yang valid.");
        return;
    }

    // Validasi alamat
    if (customerAddress.length < 10) {
        alert("Alamat harus terdiri dari minimal 10 karakter.");
        return;
    }

    // Menghitung total pesanan
    const calculation = calculateTotal();

    // Membuat ringkasan pesanan
    const orderDetails = cart.map(item => {
        const product = products.find(
            product => product.id === item.id
        );

        return `${product.name} (${item.qty} buah)`;
    }).join(", ");

    // Simulasi checkout
    orderMessage.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Pesanan Berhasil Dibuat!";

    const customer = document.createElement("p");
    customer.textContent = `Nama: ${customerName}`;

    const email = document.createElement("p");
    email.textContent = `Email: ${customerEmail}`;

    const address = document.createElement("p");
    address.textContent = `Alamat: ${customerAddress}`;

    const items = document.createElement("p");
    items.textContent = `Produk: ${orderDetails}`;

    const total = document.createElement("p");
    total.textContent = `Total pembayaran: ${formatRupiah(calculation.total)}`;

    const note = document.createElement("p");
    note.textContent =
        "Catatan: Ini hanya simulasi. Belum ada pembayaran sungguhan.";

    orderMessage.append(
        heading,
        customer,
        email,
        address,
        items,
        total,
        note
    );

    orderMessage.classList.remove("hidden");

    // Kosongkan keranjang
    cart = [];
    saveCart();
    updateCart();

    // Kosongkan form
    checkoutForm.reset();

    // Arahkan perhatian ke pesan
    orderMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});


// =====================================
// 15. MENU RESPONSIF
// =====================================

menuToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu" : "Buka menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});


// Tutup menu setelah link diklik
navMenu.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu");
        menuToggle.textContent = "☰";
    }
});


// =====================================
// 16. TAHUN OTOMATIS DI FOOTER
// =====================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// =====================================
// 17. MENJALANKAN WEBSITE
// =====================================

// Menampilkan produk saat website dibuka
displayProducts(products);

// Menampilkan keranjang yang tersimpan
updateCart();

console.log("Toko Rama berhasil dijalankan!");