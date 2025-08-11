const validEmail = "amira@gmail.com";
const validPassword = "123456";

document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('pass');
    const loginBtn = document.querySelector('.login-btn');

    const validEmail = "amira@gmail.com";
    const validPassword = "123456";

    loginBtn.addEventListener('click', function (e) {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if (email === '' || password === '') {
            Swal.fire({
                icon: 'warning',
                title: 'Oops...',
                text: 'Please fill in all fields!',
                position: 'top',
                confirmButtonColor: '#d33',
                timer: 3000,
                timerProgressBar: true
            });
        } else if (email === validEmail && password === validPassword) {
          
            Swal.fire({
                icon: 'success',
                title: 'Login Successful!',
                position: 'top',
                showConfirmButton: false,
                timer: 2000
            }).then(() => {
                window.location.href = 'home.html'; 
            });
        } else {
           
            Swal.fire({
                icon: 'error',
                title: 'Login Failed',
                text: 'Incorrect email or password.',
                position: 'top',
                confirmButtonColor: '#d33',
                timer: 3000,
                timerProgressBar: true
            });
        }
    });
});



var swiper = new Swiper(".mySwiper", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });



// Arrays for houses and custom products
const gryffindor = [
  { name: "Gryffindor Robe", price: "Price : $50", img: "ProductImages/2ee3374dce97bda6233ba6207674720d.jpg" },
  { name: "Greyffindor Scarf", price: "Price : $30", img: "ProductImages/4ef8420ed8c23eb4b61b2214b417326c.jpg" },
  { name: "Gryffindor Quidditch Jumper", price: "Price : $40", img: "ProductImages/211c228e9608e26a3804fbe7d1f418fb.jpg" },
  { name: "Gryffindor Gloves", price: "Price : $15", img: "ProductImages/f1f82ef2e34ab15e039bf1aaed469861.jpg" },
  { name: "Gryffindor Tie", price: "Price : $10", img: "ProductImages/29faa4baea8ee0f8685af1e9f59b9f47.jpg" },
  { name: "Gryffindor Headband", price: "Price : $8", img: "ProductImages/d78f95c3de0c51065813313142bf5101.jpg" },
  { name: "Gryffindor Ice Cap", price: "Price : $8", img: "ProductImages/6b96371df9cbd30f4427353b3b9ae1ec.jpg" },
];

const Slytherin = [
  { name: "Slytherin Robe", price: "Price : $50", img: "ProductImages/Screenshot 2025-08-10 170810.png" },
  { name: "Slytherin Scarf", price: "Price : $30", img: "ProductImages/4682e7fea413b97a4ae163f279c97fdb.jpg" },
  { name: "Slytherin Quidditch Jumper", price: "Price : $40", img: "ProductImages/325a27dc9fa4033c40b1d133c93e8806.jpg" },
  { name: "Slytherin Gloves", price: "Price : $15", img: "ProductImages/2b7812666ee21ba439fe2d76cd36c695.jpg" },
  { name: "Slytherin Tie", price: "Price : $10", img: "ProductImages/9e677a173aa89454a220b39be39bcf27.jpg" },
  { name: "Slytherin Hair Accessories", price: "Price : $8", img: "ProductImages/4dfaf5f9e5e863667abee7c6ff732703.jpg" },
];

const Hufflepuff = [
  { name: "Hufflepuff Robe", price: "Price : $20", img: "ProductImages/4cea13f0fcc98c4540700179b2dce4bc.jpg" },
  { name: "Hufflepuff Scarf", price: "Price : $30", img: "ProductImages/2b77577f5735ee790444b5f1db7f6c54.jpg" },
  { name: "Hufflepuff Quidditch Jumper", price: "Price : $40", img: "ProductImages/a8d965cb0aca0b31389f6a5d7e867ae5.jpg" },
  { name: "Hufflepuff Gloves", price: "Price : $15", img: "ProductImages/479e81c0e7fe9952063090590a3483a8.jpg" },
  { name: "Hufflepuff Tie", price: "Price : $10", img: "ProductImages/6db0f3dc1c8a576109ae5954b4390089.jpg" },
  { name: "Hufflepuff Hair Accessories", price: "Price : $8", img: "ProductImages/42c272fb84c8cc471ad17f5ebf874468.jpg" },
  { name: "Hufflepuff Cap", price: "Price : $12", img: "ProductImages/23a4e47c028dbf4c50675ca1fcd1530c.jpg" },
  { name: "Hufflepuff Sweater", price: "Price : $25", img: "ProductImages/edffaf336aa97749f83bd45426c5af08.jpg" },
];

const Ravenclaw = [
  { name: "Ravenclaw Robe", price: "Price : $50", img: "ProductImages/Screenshot 2025-08-10 185755.png" },
  { name: "Ravenclaw Scarf", price: "Price : $30", img: "ProductImages/2e67336f9a243b69b7292d1ccd17e06e.jpg" },
  { name: "Ravenclaw Quidditch Jumper", price: "Price : $40", img: "ProductImages/851ce4a6c7bdd55a291c25c71edc1d7f.jpg" },
  { name: "Ravenclaw Gloves", price: "Price : $15", img: "ProductImages/f1cc15693044108855a869b73adf644b.jpg" },
  { name: "Ravenclaw Tie", price: "Price : $10", img: "ProductImages/53a3132df39ebdfcce0e50f7bf661110.jpg" },
  { name: "Ravenclaw Headband", price: "Price : $8", img: "ProductImages/741c8f9045079beb32b5469279211b50.jpg" },
  { name: "Ravenclaw handbag", price: "Price : $35", img: "ProductImages/5b507b5087c1b83b78b4e428d29fef67.jpg" },
];

const cusAcss= [
  { name: "Harry Potter's Wand", price: "Price : $33", img: "ProductImages/3ee1ef8e9653a277ab57195f3974b7f9.jpg" },
    { name: "Luna's Wand", price: "Price : $33", img: "ProductImages/e43a28d7a8e0c5bbf2c363c8c186e48f.jpg" },
    { name: "Elder Wand", price: "Price : $33", img: "ProductImages/3371557e6a353b462d72483f4245fb71.jpg" },
    { name: "Voldemort", price: "Price : $33", img: "ProductImages/700eadbe1ba42c7d79fb6b77e0342e3b.jpg" },
    { name: "Golden Snitch", price: "Price : $14", img: "ProductImages/e67ba5fbafa5fbe8a28d4d6beb0e8e8b.jpg" },
    { name: "Deathly Hallows Necklace", price: "Price : $20", img: "ProductImages/ff0ef50edd229fdfecb3fce210b4e265.jpg" },
    { name: "Slytherin Bracelet", price: "Price : $14", img: "ProductImages/cffd65832074efd76568e524b37a3b0a.jpg" },
  ];

// المصفوفة الخاصة بالمنتجات المخصصة، تُحمّل من localStorage لو موجودة
const CustAccess = (() => {
  let storedd = localStorage.getItem("CustAccess");
  if (storedd) {
    try {
      let parsed = JSON.parse(storedd);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch (e) {
      console.error("Error parsing CustAccess from localStorage", e);
    }
  }
  return [
    { name: "Gryffindor Ring", price: "Price : $13", img: "ProductImages/0e82745758933453bf11443f722e706c.jpg" },
    { name: "Golden Snitch Bag", price: "Price : $27", img: "ProductImages/9d19c5700b3d675f4c29df8a550ca761.jpg" },
    
  ];
})();

// Function to save CustAccess array in localStorage
function saveCustAccess() {
  localStorage.setItem("CustAccess", JSON.stringify(CustAccess));
}

// Function to render products in container with optional houseName for remove btn
function renderProducts(products, containerId, houseName) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = ""; // clear existing products

  products.forEach((product, index) => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.price}</p>
      <button class="add-btn btn btn-primary mb-2">Add to Cart</button>
      <button class="remove-btn btn btn-danger" data-index="${index}" data-house="${houseName}">Remove</button>
    `;
    container.appendChild(card);
  });
}

// Initial render call (put this where you want to render in your page)
function initialRenderAll() {
  renderProducts(gryffindor, "gryffindor-container", "gryffindor");
  renderProducts(Slytherin, "Slytherin-container", "Slytherin");
  renderProducts(Hufflepuff, "Hufflepuff-container", "Hufflepuff");
  renderProducts(Ravenclaw, "Ravenclaw-container", "Ravenclaw");
  renderProducts(cusAcss, "CstAcss-container", "cusAcss");
  renderProducts(CustAccess, "CustAccess-container", "CustAccess");
}

// Cart count
let count = 0;
const cartCount = document.getElementById("cart-count");
if (cartCount) cartCount.textContent = count;

// Add to cart button logic
document.addEventListener("click", function (e) {
if (e.target.classList.contains("add-btn")) {
    const productCard = e.target.closest(".product-card");
    const name = productCard.querySelector("h3").textContent;
    const price = productCard.querySelector("p").textContent;
    const img = productCard.querySelector("img").src;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name, price, img });
    localStorage.setItem("cart", JSON.stringify(cart));

    count++;
    if (cartCount) cartCount.textContent = count;

    Swal.fire({
        icon: "success",
        title: "Added to Cart!",
        timer: 1500,
        showConfirmButton: false
    });
}

});

// Remove product button logic
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("remove-btn")) {
    const index = parseInt(e.target.getAttribute("data-index"));
    const house = e.target.getAttribute("data-house");

    Swal.fire({
      title: "Are You Sure?",
      text: "This item will be removed",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Remove",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        let targetArray;

        switch (house) {
          case "gryffindor":
            targetArray = gryffindor;
            break;
          case "Slytherin":
            targetArray = Slytherin;
            break;
          case "Hufflepuff":
            targetArray = Hufflepuff;
            break;
          case "Ravenclaw":
            targetArray = Ravenclaw;
            break;
           case "cusAcss":
            targetArray = cusAcss;
            break;
           case "CustAccess":
            targetArray = CustAccess;
            break;
          default:
            return;
        }

        if (house === "CustAccess") {
          if (!isNaN(index)) {
            targetArray.splice(index, 1);
            saveCustAccess();
          }
        } else {
         
        }

        if (count > 0) {
          count--;
          if (cartCount) cartCount.textContent = count;
        }

        renderProducts(targetArray, `${house}-container`, house);

        Swal.fire("Removed Successfully", "", "success");
      }
    });
  }
});

// إذا الصفحة تحتوي على فورم إضافة منتج جديد، نضيف event listener للفورم
const addProductForm = document.getElementById("add-product-form");
if (addProductForm) {
  addProductForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("product-name").value.trim();
    const price = document.getElementById("product-price").value.trim();
    const img = document.getElementById("product-img").value.trim();

    if (!name || !price || !img) {
      Swal.fire({
        icon: "warning",
        title: "Please fill in all fields!",
        timer: 2000,
        timerProgressBar: true,
      });
      return;
    }

    const newProduct = {
      name: name,
      price: `Price : $${price}`,
      img: img,
    };

    CustAccess.push(newProduct);
    saveCustAccess();

    Swal.fire({
      icon: "success",
      title: "Product added successfully!",
      timer: 2000,
      timerProgressBar: true,
    }).then(() => {
      window.location.href = "products.html"; // توجه تلقائي لصفحة المنتجات بعد الإضافة
    });

    addProductForm.reset();
  });
}

// شغّل العرض الأولي إذا الصفحة تحتوي على حاويات المنتجات
window.addEventListener("DOMContentLoaded", () => {
  initialRenderAll();
});
// localStorage.clear();
