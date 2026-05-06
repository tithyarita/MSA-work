 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
        import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-analytics.js";
        import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

        const firebaseConfig = {
            apiKey: "AIzaSyDy4zHUsToKYQMT-K7wJdsFvGx8ykgiazg",
            authDomain: "christmas-gift-61d68.firebaseapp.com",
            projectId: "christmas-gift-61d68",
            storageBucket: "christmas-gift-61d68.firebasestorage.app",
            messagingSenderId: "552555761089",
            appId: "1:552555761089:web:def0b71ac2460014bef340",
            measurementId: "G-9QLTXV1J2R"
        };

        const app = initializeApp(firebaseConfig);
        const analytics = getAnalytics(app);
        const db = getFirestore(app);

        const giftItems = [
            { src: "img/gift1.png", weight: 10 },
            { src: "img/gift2.png", weight: 10 },
            { src: "img/gift3.png", weight: 10 },
            { src: "img/gift4.png", weight: 10 },
            { src: "img/gift5.png", weight: 10 },
            { src: "img/gift6.png", weight: 4 },
            { src: "img/gift7.png", weight: 4 },
            { src: "img/gift8.png", weight: 4 },
            { src: "img/gift9.png", weight: 4 },
            { src: "img/gift10.png", weight: 4 },
            { src: "img/gift11.png", weight: 1 },
            { src: "img/gift12.png", weight: 1 },
            { src: "img/gift13.png", weight: 2 },
            { src: "img/gift14.png", weight: 1 },
            { src: "img/gift15.png", weight: 1 }
        ];

        function weightedRandom(items) {
            const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
            let random = Math.random() * totalWeight;
            for (let item of items) {
                if (random < item.weight) return item.src;
                random -= item.weight;
            }
        }

        const gifts = document.querySelectorAll(".gift img");
        let remainingChances = 3;
        const h1 = document.querySelector("h1");

        const popup = document.querySelector(".popup");
        const popupImg = document.getElementById("popup-img");
        const overlay = document.querySelector(".overlay");
        const claimBtn = document.getElementById("claim-btn");

        let hasUserInfo = false;
        const infoPopup = document.getElementById("info-popup");
        const infoOverlay = document.getElementById("info-overlay");
        const infoSubmit = document.getElementById("info-submit");
        let userInfo = { name: "", email: "", phone: "" };

        // Handle form submission
        infoSubmit.addEventListener("click", async () => {
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();

            if (!name || !email || !phone) {
                alert("Please fill in all fields!");
                return;
            }

            userInfo = { name, email, phone };

            try {
                const docRef = await addDoc(collection(db, "user-info"), {
                    name: name,
                    email: email,
                    phone: phone,
                    timestamp: new Date()
                });
                console.log("Document written with ID: ", docRef.id);
            } catch (e) {
                console.error("Error adding document: ", e);
            }

            hasUserInfo = true;
            infoPopup.style.display = "none";
            infoOverlay.style.display = "none";
        });

        gifts.forEach(gift => {
            gift.addEventListener("click", () => {
                if (!hasUserInfo) {
                    infoPopup.style.display = "block";
                    infoOverlay.style.display = "block";
                    return;
                }

                if (remainingChances > 0 && gift.style.pointerEvents !== "none") {
                    const randomItem = weightedRandom(giftItems);

                    popupImg.src = randomItem;
                    popup.style.display = "block";
                    overlay.style.display = "block";

                    gift.dataset.selectedItem = randomItem;
                    gift.dataset.clicked = "true";

                    remainingChances--;
                    h1.textContent = `${remainingChances} Chance${remainingChances === 1 ? '' : 's'} Remaining`;
                } else if (remainingChances <= 0) {
                    alert("No more chances!");
                }
            });
        });

        claimBtn.addEventListener("click", () => {
            popup.style.display = "none";
            overlay.style.display = "none";

            gifts.forEach(gift => {
                if (gift.dataset.clicked === "true") {
                    gift.src = gift.dataset.selectedItem;
                    gift.style.pointerEvents = "none";
                    gift.classList.add("claimed"); // instead of fixed width in JS
                    delete gift.dataset.clicked;
                }
            });
        });


        document.querySelector(".btn1").addEventListener("click", () => {
            gifts.forEach(gift => {
                gift.src = "img/gift.png";
                gift.style.pointerEvents = "auto";
                gift.classList.remove("claimed"); // remove claimed state if any
                gift.classList.add("reset");      // add reset state
            });
            remainingChances = 3;
            h1.textContent = `${remainingChances} Chances Remaining`;
        });
