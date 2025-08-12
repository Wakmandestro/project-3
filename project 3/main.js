
const button = document.querySelector("#applyPromo")
const promoinput = document.querySelector("#promoInput")
const promomsg = document.querySelector("#promoMessage")
const errormsg = document.querySelector("#errorcode")
const pricedisplay = document.querySelector("#priceDisplay")
const price =  document.querySelector("#price")
const slidebar = document.querySelector("#slidebar") 
const slideicon = document.querySelector("#slideicon")
const croixSlidebar = document.querySelector("#croix-slidebar")
const croixCart = document.querySelector("#croix-cart")
const cartContainer = document.querySelector("#cart-container")
const showcart = document.querySelector(".showcart")


slideicon.addEventListener('click', () => {
    slidebar.classList.add('active');
    slideicon.style.display = "none";
});

croixSlidebar.addEventListener('click', () => {
    slidebar.classList.remove('active');
    slideicon.style.display = "block";
});

croixCart.addEventListener('click', (e) => {
    e.stopPropagation(); // <-- idem, empêche de déclencher le handler global
    cartContainer.classList.remove('open');
    cartContainer.style.display = "none";
});
// Ouvrir le cart
document.querySelectorAll('.showcart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation(); // <-- empêche le "clic en dehors" de s'activer juste après
    cartContainer.classList.add('open');
  });
});

// Fermer via croix
// if (croixCart) {
//   croixCart.addEventListener('click', (e) => {
//     e.stopPropagation(); // <-- idem, empêche de déclencher le handler global
//     cartContainer.classList.remove('open');
//     cartContainer.style.display = "none";
//   });
// }

document.addEventListener('click', (e) => {
    if (!cartContainer.classList.contains('open')) return; // pas ouvert => on sort

    // Si clic sur la poubelle ou à l'intérieur d'un bouton remove
    if (e.target.closest('.remove-btn')) return;

    // Si clic en dehors du cart
    if (!cartContainer.contains(e.target)) {
        cartContainer.classList.remove('open');
    }
});


document.addEventListener('click', function(event) {
    // Vérifie si le slidebar est ouvert
    if (slidebar.classList.contains('active')) {
        // Si le clic n'est pas dans le slidebar ni sur le bouton d'ouverture
        if (!slidebar.contains(event.target) && event.target !== slideicon) {
            slidebar.classList.remove('active');
            slideicon.style.display = "block";
        }
    }
});


// PANIER code

const products = [
    { name: "Adidas samba", price: 25000, image: "./img1.jpg" },
    { name: "Jordan 1", price: 10000, image: "./img3.jpg" },
    { name: "Jordan 4 brick", price: 80000, image: "./img4.jpg" },
];

// creation du panier
const cart = JSON.parse(localStorage.getItem('cart')) || [];

// sauvegarde du panier
function saveCart (){
    localStorage.setItem('cart', JSON.stringify(cart))
}


function renderProducts() {
    const productList = document.getElementById("product-list");
    productList.innerHTML = "";

    products.forEach((product, index) => {
        const div = document.createElement("div");
        div.classList.add("product");
        
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Prix : ${product.price} FCFA</p>
            <button onclick="addToCart(${index})">Ajouter</button>`
        ;
        productList.appendChild(div);
    });
}

function addToCart(productIndex) {
    const product = products[productIndex];
    const existingItem = cart.find(item => item.name === product.name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
        alert("votre produit a été ajouté au panier")
    }
    saveCart();
    renderCart();
}

function renderCart() {
    const cartContainer = document.getElementById("cart-container");
    cartContainer.innerHTML = "<h2>VOTRE PANIER</h2>";

    let total = 0;

    cart.forEach((item, index) => {
        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <span>${item.name}</span>
            <span>${item.price} FCFA</span>
            <input type="number" min="1" value="${item.quantity}" onchange="updateQuantity(${index}, this.value)">
            <button class="remove-btn" onclick="removeFromCart(${index})">🗑</button>`
        ;

        cartContainer.appendChild(div);

        total += item.price * item.quantity;
        const totalDiv = document.createElement("div");
        totalDiv.classList.add("total");
        totalDiv.innerHTML = `Total : ${total} FCFA`;
        cartContainer.appendChild(totalDiv);

        button.addEventListener('click', () =>{
    const input = promoinput.value;
    const prices = item.price * item.quantity;
    const calcul = prices * 0.85;
    if( input == "SNEAK15"){
        promomsg.style.display = "block";
        errormsg.style.display = "none";
        pricedisplay.textContent = `Total prix: ${calcul.toLocaleString()} FCFA`;
    }else{
        promomsg.style.display = "none";
        errormsg.style.display = "block";
    }
})

    });
}

// Mettre à jour quantité
function updateQuantity(index, quantity) {
    if (quantity > 0) {
        cart[index].quantity = parseInt(quantity);
    }
    renderCart();
}

// Supprimer un produit
function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
}

// Lancer au démarrage
renderProducts();
renderCart(); 