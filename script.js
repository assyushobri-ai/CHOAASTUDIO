document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // 1. PEMAIN MUZIK LATAR (BERFUNGSI DI SEMUA PAGE)
    // ==========================================
    const playlist = [
        { title: "Noire Piano Mood", url: "https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3" },
        { title: "Midnight Gallery Lo-Fi", url: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3" },
        { title: "Editorial Lounge", url: "https://cdn.pixabay.com/download/audio/2022/10/25/audio_946bc6eb4c.mp3" }
    ];

    let currentTrackIndex = 0;
    let isPlaying = false;
    const audioPlayer = new Audio(playlist[currentTrackIndex].url);
    audioPlayer.volume = 0.3;

    const btnPlayPause = document.getElementById("btn-play-pause");
    const playPauseIcon = document.getElementById("play-pause-icon");
    const btnNextTrack = document.getElementById("btn-next-track");
    const trackTitleEl = document.getElementById("track-title");
    const trackStatusEl = document.getElementById("track-status");
    const equalizerEl = document.getElementById("equalizer");

    function updateMusicUI() {
        if (!trackTitleEl) return;
        trackTitleEl.textContent = playlist[currentTrackIndex].title;
        if (isPlaying) {
            playPauseIcon.className = "bi bi-pause-fill fs-6";
            trackStatusEl.textContent = "Playing";
            equalizerEl.classList.add("playing");
        } else {
            playPauseIcon.className = "bi bi-play-fill fs-6";
            trackStatusEl.textContent = "Klik Play";
            equalizerEl.classList.remove("playing");
        }
    }

    function playTrack() {
        audioPlayer.play().then(() => {
            isPlaying = true;
            updateMusicUI();
        }).catch(() => {
            isPlaying = false;
            updateMusicUI();
        });
    }

    if (btnPlayPause) {
        btnPlayPause.addEventListener("click", (e) => {
            e.stopPropagation();
            if (isPlaying) {
                audioPlayer.pause();
                isPlaying = false;
                updateMusicUI();
            } else {
                playTrack();
            }
        });
    }

    if (btnNextTrack) {
        btnNextTrack.addEventListener("click", (e) => {
            e.stopPropagation();
            currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
            audioPlayer.src = playlist[currentTrackIndex].url;
            playTrack();
        });
    }

    audioPlayer.addEventListener("ended", () => {
        currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
        audioPlayer.src = playlist[currentTrackIndex].url;
        playTrack();
    });

    // ==========================================
    // 2. SISTEM LOG IN & SIGN UP (SEMUA PAGE)
    // ==========================================
    const authModalEl = document.getElementById('authModal');
    const authModal = authModalEl ? new bootstrap.Modal(authModalEl) : null;

    const btnLoginModal = document.getElementById("btn-login-modal");
    const btnSignupModal = document.getElementById("btn-signup-modal");

    if (btnLoginModal) {
        btnLoginModal.addEventListener("click", () => {
            bootstrap.Tab.getOrCreateInstance(document.getElementById("tab-login")).show();
        });
    }
    if (btnSignupModal) {
        btnSignupModal.addEventListener("click", () => {
            bootstrap.Tab.getOrCreateInstance(document.getElementById("tab-signup")).show();
        });
    }

    const signupForm = document.getElementById("signup-form");
    if (signupForm) {
        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("signup-name").value.trim();
            const email = document.getElementById("signup-email").value.trim();
            const password = document.getElementById("signup-password").value;

            let users = JSON.parse(localStorage.getItem("choaa_users")) || [];
            if (users.some(u => u.email === email)) {
                alert("Emel ini telah didaftarkan. Sila log masuk.");
                return;
            }

            const newUser = { name, email, password };
            users.push(newUser);
            localStorage.setItem("choaa_users", JSON.stringify(users));
            localStorage.setItem("choaa_current_user", JSON.stringify(newUser));

            alert(`Pendaftaran berjaya. Selamat datang ke ChoaaStudio, ${name}.`);
            signupForm.reset();
            if (authModal) authModal.hide();
            updateAuthUI();
        });
    }

    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("login-email").value.trim();
            const password = document.getElementById("login-password").value;

            let users = JSON.parse(localStorage.getItem("choaa_users")) || [];
            const validUser = users.find(u => u.email === email && u.password === password);

            if (validUser) {
                localStorage.setItem("choaa_current_user", JSON.stringify(validUser));
                alert(`Log masuk berjaya. Hai, ${validUser.name}.`);
                loginForm.reset();
                if (authModal) authModal.hide();
                updateAuthUI();
            } else {
                alert("Emel atau kata laluan tidak tepat.");
            }
        });
    }

    const btnLogout = document.getElementById("btn-logout");
    if (btnLogout) {
        btnLogout.addEventListener("click", () => {
            localStorage.removeItem("choaa_current_user");
            alert("Anda telah log keluar.");
            updateAuthUI();
        });
    }

    function updateAuthUI() {
        const currentUser = JSON.parse(localStorage.getItem("choaa_current_user"));
        const greeting = document.getElementById("user-greeting");
        const loginAlert = document.getElementById("login-alert");
        const bookNameInput = document.getElementById("book-name");
        const reviewNameInput = document.getElementById("review-name");

        if (currentUser) {
            if (greeting) {
                greeting.textContent = currentUser.name.toUpperCase();
                greeting.classList.remove("d-none");
            }
            if (btnLoginModal) btnLoginModal.classList.add("d-none");
            if (btnSignupModal) btnSignupModal.classList.add("d-none");
            if (btnLogout) btnLogout.classList.remove("d-none");
            if (loginAlert) loginAlert.classList.add("d-none");
            if (bookNameInput) bookNameInput.value = currentUser.name;
            if (reviewNameInput) reviewNameInput.value = currentUser.name;
            renderBookings(currentUser.email);
        } else {
            if (greeting) greeting.classList.add("d-none");
            if (btnLoginModal) btnLoginModal.classList.remove("d-none");
            if (btnSignupModal) btnSignupModal.classList.remove("d-none");
            if (btnLogout) btnLogout.classList.add("d-none");
            if (loginAlert) loginAlert.classList.remove("d-none");
            if (bookNameInput) bookNameInput.value = "";
            const myBookingsSec = document.getElementById("my-bookings-section");
            if (myBookingsSec) myBookingsSec.classList.add("d-none");
        }
    }

    // ==========================================
    // 3. NAVIGASI PILIH PAKEJ DARI GALLERY.HTML KE BOOKING.HTML
    // ==========================================
    document.querySelectorAll(".select-pkg-redirect").forEach(btn => {
        btn.addEventListener("click", () => {
            const chosenPkg = btn.getAttribute("data-pkg");
            localStorage.setItem("choaa_preselected_pkg", chosenPkg);
            window.location.href = "booking.html";
        });
    });

    // ==========================================
    // 4. LOGIK HALAMAN TEMPAHAN (BOOKING.HTML)
    // ==========================================
    const bookingForm = document.getElementById("booking-form");
    if (bookingForm) {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById("book-date").setAttribute("min", today);

        let selectedBgName = "Minimalist Noir & Shadow";
        let selectedBgPrice = 0;

        const packageSelect = document.getElementById("book-package");
        const selectedBgInput = document.getElementById("selected-bg-input");
        const addonCheckboxes = document.querySelectorAll(".addon-checkbox");
        const totalPriceDisplay = document.getElementById("total-price-display");
        const paxInput = document.getElementById("book-pax-count");

        // Semak jika user datang dari halaman gallery.html dengan pakej pilihan
        const preselectedPkg = localStorage.getItem("choaa_preselected_pkg");
        if (preselectedPkg) {
            packageSelect.value = preselectedPkg;
            if (preselectedPkg.includes(">10 Orang")) paxInput.value = 12;
            localStorage.removeItem("choaa_preselected_pkg");
        }

        function calculateTotal() {
            const selectedOption = packageSelect.options[packageSelect.selectedIndex];
            const pkgPrice = parseInt(selectedOption.getAttribute("data-price")) || 0;

            let addonsPrice = 0;
            addonCheckboxes.forEach(cb => {
                if (cb.checked) addonsPrice += parseInt(cb.value);
            });

            const grandTotal = pkgPrice + selectedBgPrice + addonsPrice;
            totalPriceDisplay.textContent = `RM ${grandTotal}`;
            return grandTotal;
        }

        packageSelect.addEventListener("change", calculateTotal);
        addonCheckboxes.forEach(cb => cb.addEventListener("change", calculateTotal));

        paxInput.addEventListener("change", () => {
            const pax = parseInt(paxInput.value);
            if (pax > 10 && !packageSelect.value.includes(">10 Orang")) {
                alert("Bilangan kehadiran melebihi 10 orang. Pilihan ditukar kepada pakej Grand Gathering (>10 Orang).");
                packageSelect.value = "Pakej Kumpulan Besar (>10 Orang)";
                calculateTotal();
            }
        });

        const bgCards = document.querySelectorAll(".noire-bg-card");
        bgCards.forEach(card => {
            card.addEventListener("click", () => {
                bgCards.forEach(c => c.classList.remove("selected"));
                card.classList.add("selected");

                selectedBgName = card.getAttribute("data-bg");
                selectedBgPrice = parseInt(card.getAttribute("data-price"));

                const priceLabel = selectedBgPrice === 0 ? "Termasuk Pakej" : `+ RM ${selectedBgPrice}`;
                selectedBgInput.value = `${selectedBgName} (${priceLabel})`;
                calculateTotal();
            });
        });

        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const currentUser = JSON.parse(localStorage.getItem("choaa_current_user"));

            if (!currentUser) {
                alert("Sila Log Masuk atau Daftar Akaun terlebih dahulu.");
                if (authModal) authModal.show();
                return;
            }

            let selectedAddons = [];
            addonCheckboxes.forEach(cb => {
                if (cb.checked) selectedAddons.push(cb.getAttribute("data-label"));
            });

            const bookingData = {
                id: Date.now(),
                userEmail: currentUser.email,
                package: packageSelect.value,
                background: selectedBgName,
                addons: selectedAddons.length > 0 ? selectedAddons.join(", ") : "Tiada",
                name: document.getElementById("book-name").value,
                phone: document.getElementById("book-phone").value,
                date: document.getElementById("book-date").value,
                time: document.getElementById("book-time").value,
                pax: paxInput.value,
                totalPrice: calculateTotal()
            };

            let bookings = JSON.parse(localStorage.getItem("choaa_bookings")) || [];
            bookings.push(bookingData);
            localStorage.setItem("choaa_bookings", JSON.stringify(bookings));

            alert(`Tempahan anda di ChoaaStudio telah disahkan. Jumlah: RM ${bookingData.totalPrice}`);
            renderBookings(currentUser.email);
        });

        calculateTotal();
    }

    function renderBookings(userEmail) {
        const section = document.getElementById("my-bookings-section");
        const tbody = document.getElementById("bookings-table-body");
        if (!section || !tbody) return;

        const bookings = JSON.parse(localStorage.getItem("choaa_bookings")) || [];
        const userBookings = bookings.filter(b => b.userEmail === userEmail);

        if (userBookings.length > 0) {
            section.classList.remove("d-none");
            tbody.innerHTML = userBookings.map(b => `
                <tr>
                    <td>
                        <div class="fw-semibold">${b.package}</div>
                        <small class="text-muted">Set: ${b.background} | Tambahan: ${b.addons}</small>
                    </td>
                    <td>${b.date} <br><small class="text-muted">${b.time}</small></td>
                    <td>${b.pax} Orang</td>
                    <td class="fw-semibold">RM ${b.totalPrice}</td>
                    <td><span class="badge bg-dark rounded-0">DISAHKAN</span></td>
                    <td>
                        <button class="btn btn-outline-danger btn-sm rounded-0 cancel-booking-btn" data-id="${b.id}">Batal</button>
                    </td>
                </tr>
            `).join("");

            document.querySelectorAll(".cancel-booking-btn").forEach(btn => {
                btn.addEventListener("click", () => {
                    if (confirm("Adakah anda pasti ingin membatalkan tempahan ini?")) {
                        const idToCancel = parseInt(btn.getAttribute("data-id"));
                        const updatedBookings = bookings.filter(item => item.id !== idToCancel);
                        localStorage.setItem("choaa_bookings", JSON.stringify(updatedBookings));
                        renderBookings(userEmail);
                    }
                });
            });
        } else {
            section.classList.add("d-none");
        }
    }

    // ==========================================
    // 5. GRAF STATISTIK (GALLERY.HTML)
    // ==========================================
    const ctx = document.getElementById('studioChart');
    if (ctx && typeof Chart !== "undefined") {
        const bookings = JSON.parse(localStorage.getItem("choaa_bookings")) || [];
        const counts = {
            "Minimalist Ivory": 14,
            "Vintage Heritage": 9,
            "Monochrome Noir": 18,
            "Warm Editorial": 12
        };

        bookings.forEach(b => {
            if (b.background.includes("Minimalist")) counts["Minimalist Ivory"]++;
            else if (b.background.includes("Vintage")) counts["Vintage Heritage"]++;
            else if (b.background.includes("Monochrome")) counts["Monochrome Noir"]++;
            else if (b.background.includes("Warm")) counts["Warm Editorial"]++;
        });

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.keys(counts),
                datasets: [{
                    label: 'Jumlah Tempahan (Sesi)',
                    data: Object.values(counts),
                    backgroundColor: [
                        'rgba(244, 241, 234, 0.85)',
                        'rgba(156, 154, 142, 0.85)',
                        'rgba(212, 200, 158, 0.85)',
                        'rgba(255, 255, 255, 0.65)'
                    ],
                    borderColor: '#ffffff',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, ticks: { color: '#b8b5a8', stepSize: 5 }, grid: { color: 'rgba(255,255,255,0.1)' } },
                    x: { ticks: { color: '#f4f1ea', font: { size: 11 } }, grid: { display: false } }
                }
            }
        });
    }

    // ==========================================
    // 6. ULASAN PELANGGAN & CONTACT (REVIEWS.HTML)
    // ==========================================
    const reviewsContainer = document.getElementById("reviews-list-container");
    const defaultReviews = [
        {
            name: "Aisyah & Keluarga (14 Orang)",
            pkg: "Grand Gathering (>10 Orang)",
            rating: 5,
            comment: "Studio sangat selesa walaupun kami datang 14 orang! Pencahayaan dan hasil suntingan memang nampak macam majalah fesyen.",
            date: "Nov 2026"
        },
        {
            name: "Hannah Zulkifli",
            pkg: "Solo & Intimate Duo",
            rating: 5,
            comment: "Suka sangat set Monochrome Noir & Minimalist Ivory. Jurugambar sangat pandai bagi arahan pose.",
            date: "Dis 2026"
        }
    ];

    function renderReviews() {
        if (!reviewsContainer) return;
        const savedReviews = JSON.parse(localStorage.getItem("choaa_reviews")) || defaultReviews;
        reviewsContainer.innerHTML = savedReviews.map(rev => {
            const stars = "★".repeat(rev.rating) + "☆".repeat(5 - rev.rating);
            return `
                <div class="col-12">
                    <div class="review-card">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <div>
                                <h6 class="noire-card-heading fs-5 mb-0">${rev.name}</h6>
                                <span class="noire-kicker" style="font-size: 0.58rem;">${rev.pkg} • ${rev.date}</span>
                            </div>
                            <span class="review-stars">${stars}</span>
                        </div>
                        <p class="small text-white opacity-75 mb-0" style="line-height: 1.7;">“${rev.comment}”</p>
                    </div>
                </div>
            `;
        }).join("");
    }

    const reviewForm = document.getElementById("review-form");
    if (reviewForm) {
        reviewForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("review-name").value.trim();
            const pkg = document.getElementById("review-pkg").value;
            const rating = parseInt(document.getElementById("review-rating").value);
            const comment = document.getElementById("review-comment").value.trim();

            const savedReviews = JSON.parse(localStorage.getItem("choaa_reviews")) || defaultReviews;
            savedReviews.unshift({ name, pkg, rating, comment, date: "Baru Sahaja" });

            localStorage.setItem("choaa_reviews", JSON.stringify(savedReviews));
            document.getElementById("review-comment").value = "";
            renderReviews();
            alert("Terima kasih! Ulasan anda telah dipaparkan.");
        });
    }

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Terima kasih! Pertanyaan anda telah dihantar kepada pasukan ChoaaStudio.");
            contactForm.reset();
        });
    }

    updateAuthUI();
    renderReviews();
});