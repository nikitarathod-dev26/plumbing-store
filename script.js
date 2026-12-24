
// 1. Hero Banner Automatic & Manual Image Slider (1st, 2nd, and 3rd images)
const bannerList = [
    "/banner4.jpg",
    "/banner2.jpg",
    "/banner3.jpg"
];

let slideIndex = 0;
const heroBox = document.querySelector(".hero");
const dots = document.querySelectorAll(".dot");

// Displays the selected slide and updates active dot indicator
function showSlide(index) {
    slideIndex = index;
    if (heroBox) {
        heroBox.style.backgroundImage = `linear-gradient(rgba(6, 40, 61, 0.72), rgba(6, 40, 61, 0.72)), url('${bannerList[slideIndex]}')`;
    }
    dots.forEach(dot => dot.classList.remove("active"));
    if (dots[slideIndex]) {
        dots[slideIndex].classList.add("active");
    }
}

// Handles manual dot click navigation
function goToSlide(index) {
    showSlide(index);
}

// Automatically advances to the next slide every 4 seconds
setInterval(() => {
    slideIndex = (slideIndex + 1) % bannerList.length;
    showSlide(slideIndex);
}, 4000);

// Initialize first slide on page load
showSlide(0);


// 2. Image Lightbox Modal (Enlarges product and showroom photos on click)
document.addEventListener("DOMContentLoaded", function () {
    const allImages = document.querySelectorAll(".product-card img, .about-image img");
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImg");
    const captionText = document.getElementById("modalCaption");

    allImages.forEach(img => {
        img.addEventListener("click", function () {
            if (modal && modalImg) {
                modal.style.display = "block";
                modalImg.src = this.src;
                captionText.innerHTML = this.alt;
            }
        });
    });
});

// Closes the lightbox modal
function closeModal() {
    const modal = document.getElementById("imageModal");
    if (modal) {
        modal.style.display = "none";
    }
}


// 3. Product Category Filtering
function filterProducts(category, btnElement) {
    const cards = document.querySelectorAll('.product-card');
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(btn => btn.classList.remove('active'));
    if (btnElement) {
        btnElement.classList.add('active');
    }

    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}


// 4. Add Selected Product Directly to Quotation Form
function selectProduct(productName) {
    const itemsBox = document.getElementById('custItems');
    if (itemsBox) {
        if (itemsBox.value === "") {
            itemsBox.value = "- " + productName + " (Qty: )";
        } else {
            itemsBox.value += "\n- " + productName + " (Qty: )";
        }
        document.getElementById('quotation').scrollIntoView({ behavior: 'smooth' });
    }
}


// 5. Send Complete Material List via WhatsApp
function sendToWhatsApp() {
    // Replace with the shop owner's actual WhatsApp number (including 91)
    const shopNumber = "919876543210"; 

    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const type = document.getElementById("custType").value;
    const items = document.getElementById("custItems").value.trim();

    if (name === "" || phone === "" || items === "") {
        alert("Please fill in your Name, Mobile Number, and Material List!");
        return;
    }

    const message = "*NEW QUOTATION REQUEST*%0A%0A"
                  + "*Name:* " + encodeURIComponent(name) + "%0A"
                  + "*Mobile:* " + encodeURIComponent(phone) + "%0A"
                  + "*Customer Type:* " + encodeURIComponent(type) + "%0A%0A"
                  + "*Required Material List:*%0A" + encodeURIComponent(items);

    const url = `https://wa.me{shopNumber}?text=${message}`;
    window.open(url, '_blank').focus();
}
