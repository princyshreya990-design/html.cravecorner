const faqBoxes = document.querySelectorAll('.faqbox');
faqBoxes.forEach(box => {
    box.addEventListener('click', () => {
        if (box.classList.contains('active')) {
            box.classList.remove('active');
        } else {
            faqBoxes.forEach(b => b.classList.remove('active'));
            box.classList.add('active');
        }
    });
});
const searchIcon = document.getElementById('searchIcon');
const searchBar = document.getElementById('searchBar');
const searchInput = document.getElementById('searchInput');
const productItems = document.querySelectorAll('.product-item');

// 🔍 Toggle search bar
searchIcon.addEventListener('click', () => {
  searchBar.classList.toggle('active');
  searchInput.focus();
});

// 🔍 Filter items by name
searchInput.addEventListener('keyup', () => {
  const filter = searchInput.value.toLowerCase();
  productItems.forEach(item => {
    const name = item.querySelector('h3').textContent.toLowerCase();
    item.style.display = name.includes(filter) ? 'block' : 'none';
  });
});

        function togglePassword() {
            const pwd = document.getElementById("password");
            pwd.type = (pwd.type === "password") ? "text" : "password";
        }

        function func(event) {
            event.preventDefault(); 

            const name = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();

            const namePattern = /^[A-Z][a-zA-Z]*$/;
            if (!namePattern.test(name)) {
                alert("Username must start with a capital letter and contain only letters!");
                return false;
            }

            if (password.length !== 6) {
                alert("Password must be exactly 6 characters long!");
                return false;
            } 

            const expiryDate = new Date();
            expiryDate.setDate(expiryDate.getDate() + 2);
            
            document.cookie = `username=${encodeURIComponent(name)}; expires=${expiryDate.toUTCString()}; path=/`;
            document.cookie = `password=${encodeURIComponent(password)}; expires=${expiryDate.toUTCString()}; path=/`;

            alert("Login successful! Cookies saved ");

           
            window.location.href = "menu.html";      
        }
  const bookBtns = document.querySelectorAll(".book-btn");
const cartPopup = document.getElementById("cartPopup");
const closeCart = document.querySelector(".close");
const bookingDetails = document.getElementById("bookingDetails");
const totalPriceElem = document.getElementById("totalPrice");
const viewBookingsBtn = document.getElementById("viewBookings");
const countElem = document.getElementById("count");

let totalPrice = 0;
let totalCount = 0;
let bookedTables = [];

bookBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const price = parseInt(btn.getAttribute("data-price"));
    const name = btn.parentElement.querySelector("h3").textContent;

    bookedTables.push({ name, price });
    totalPrice += price;
    totalCount++;

    countElem.textContent = totalCount;

 
    btn.textContent = "✅ Added!";
    btn.disabled = true;
    btn.style.background = "#4CAF50";


    setTimeout(() => {
      btn.textContent = "Book Now";
      btn.disabled = false;
      btn.style.background = "#ff7f50";
    }, 1500);
  });
});

viewBookingsBtn.addEventListener("click", () => {
  if (bookedTables.length === 0) {
    bookingDetails.innerHTML = "No tables booked yet.";
    totalPriceElem.textContent = "";
  } else {
    bookingDetails.innerHTML = bookedTables
      .map((t, i) => `${i + 1}. ${t.name} — ₹${t.price}`)
      .join("<br>");
    totalPriceElem.textContent = `💰 Total Price: ₹${totalPrice}`;
  }
  cartPopup.classList.add("open");
});

closeCart.addEventListener("click", () => {
  cartPopup.classList.remove("open");
});
