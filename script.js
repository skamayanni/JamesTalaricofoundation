document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");

        const isOpen = navMenu.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';

    });


    // Close menu after clicking a link

    document.querySelectorAll(".nav-menu a").forEach(link => {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';

        });

    });



    // =====================================
    // DONATION AMOUNT SELECTION
    // =====================================

    const amountButtons = document.querySelectorAll(".amount-btn");

    const customAmount = document.getElementById("customAmount");

    const donationTotal = document.getElementById("donationTotal");

    let selectedAmount = 100;

    function formatCurrency(amount) {
        return "$" + Number(amount).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function updateDonationTotal(amount) {
        selectedAmount = Number(amount);
        donationTotal.textContent = formatCurrency(selectedAmount);
    }

    amountButtons.forEach(button => {

        button.addEventListener("click", function () {

            amountButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            customAmount.value = "";

            updateDonationTotal(this.dataset.amount);

        });

    });


    // =====================================
    // CUSTOM DONATION
    // =====================================

    customAmount.addEventListener("input", function () {

        amountButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        const amount = Number(this.value);

        if (amount > 0) {

            updateDonationTotal(amount);

        } else {

            donationTotal.textContent = "$0.00";

            selectedAmount = 0;

        }

    });



    // =====================================
    // DONATION CAUSES
    // =====================================

    const donationTabs = document.querySelectorAll(".donation-tab");

    let selectedCause = "General Support";


    donationTabs.forEach(tab => {

        tab.addEventListener("click", function () {

            donationTabs.forEach(item => {

                item.classList.remove("active");

            });

            this.classList.add("active");

            selectedCause = this.dataset.cause;

        });

    });



    // =====================================
    // DONATION PAYMENT CONFIGURATION
    // =====================================

    /*
       IMPORTANT:

       Add your official payment link below.

       This can be a Paystack Payment Page or another
       legitimate payment link belonging to your charity.

       Do not put secret payment API keys in this file.
    */


    const PAYMENT_LINK = "";



    // =====================================
    // DONATION SUBMISSION
    // =====================================

    const donateButton = document.getElementById("donateButton");

    const donorName = document.getElementById("donorName");

    const donorEmail = document.getElementById("donorEmail");

    const paymentMessage = document.getElementById("paymentMessage");


    donateButton.addEventListener("click", function () {

        const name = donorName.value.trim();

        const email = donorEmail.value.trim();

        const amount = selectedAmount;


        paymentMessage.textContent = "";

        paymentMessage.style.color = "#174D38";


        if (!name) {

            paymentMessage.textContent = "Please enter your full name.";

            donorName.focus();

            return;

        }


        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            paymentMessage.textContent = "Please enter a valid email address.";

            donorEmail.focus();

            return;

        }


        if (!Number.isFinite(amount) || amount < 100) {

            paymentMessage.textContent = "Please enter a donation amount of at least $100.";

            customAmount.focus();

            return;

        }


        if (!PAYMENT_LINK) {

            paymentMessage.textContent =
                "Thank you for your generosity! Our secure donation payment link is being configured. Please contact our team for verified donation arrangements.";

            return;

        }


        /*
          The payment page is opened separately.
          The payment provider must be configured to handle
          the correct amount and verify completed payments.
        */


        window.open(PAYMENT_LINK, "_blank", "noopener,noreferrer");


    });



    // =====================================
    // AUTOMATIC COPYRIGHT YEAR
    // =====================================

    document.getElementById("currentYear").textContent =
        new Date().getFullYear();


    // =====================================
    // COPYRIGHT YEAR ON ALL PAGES
    // =====================================

    document.querySelectorAll(".currentYear").forEach(element => {
        element.textContent = new Date().getFullYear();
    });


    // =====================================
    // VOLUNTEER FORM
    // =====================================

    const volunteerForm = document.getElementById("volunteerForm");

    if (volunteerForm) {

        volunteerForm.addEventListener("submit", function (e) {

            e.preventDefault();

            document.getElementById("volunteerMessage").textContent =
                "Thank you for your interest! Our volunteer registration system is being connected. Please contact our team to complete your registration.";

        });

    }


    // =====================================
    // CONTACT FORM
    // =====================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (e) {

            e.preventDefault();

            document.getElementById("contactMessage").textContent =
                "Thank you for reaching out. Our contact submission system is being configured. Please contact our team directly for now.";

        });

    }

});