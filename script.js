function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    
    
    const pesanError = document.getElementById("pesanError");

    const user = dataPengguna.find(
        pengguna =>
        pengguna.email === email &&
        pengguna.password === password
    );

    if (user) {
        
        pesanError.style.display = "none";
        
        window.location.href = "dashboard.html";
    } else {
        
        pesanError.innerText = "*Email atau password yang Anda masukkan salah!";
        pesanError.style.display = "block";
    }
}


function tampilStok() {

    const tabel = document.getElementById("tabelStok");

    if (!tabel) return;

    tabel.innerHTML = "";

    dataBahanAjar.forEach(item => {

        tabel.innerHTML += `
            <tr>
                <td>${item.kodeBarang}</td>
                <td>${item.namaBarang}</td>
                <td>${item.jenisBarang}</td>
                <td>${item.edisi}</td>
                <td>${item.stok}</td>
            </tr>
        `;
    });
}

function tampilStok() {
    const tabel = document.getElementById("tabelStok");
    if (!tabel) return;

    tabel.innerHTML = "";

    dataBahanAjar.forEach(item => {
        const pathGambar = item.cover; 

        tabel.innerHTML += `
            <tr>
                <td style="padding: 8px;">
                    <img src="${pathGambar}" alt="Cover" 
                         style="width: 50px; border-radius: 5px; transition: transform 0.3s ease-in-out; cursor: pointer; position: relative;" 
                         onmouseover="this.style.transform='scale(3)'; this.style.zIndex='100'; this.style.boxShadow='0 4px 15px rgba(0,0,0,0.3)';" 
                         onmouseout="this.style.transform='scale(1)'; this.style.zIndex='1'; this.style.boxShadow='none';"
                         onerror="this.src='https://via.placeholder.com/50x70?text=No+Image'">
                </td>
                <td style="padding: 8px;">${item.kodeBarang}</td>
                <td style="padding: 8px;">${item.namaBarang}</td>
                <td style="padding: 8px;">${item.jenisBarang}</td>
                <td style="padding: 8px;">${item.edisi}</td>
                <td style="padding: 8px;">${item.stok}</td>
            </tr>
        `;
    });
}



function tambahStok() {
    const kode = document.getElementById("kodeBarang").value;
    const nama = document.getElementById("namaBarang").value;
    const sampul = document.getElementById("sampulBarang").value;
    const jenis = document.getElementById("jenisBarang").value;
    const edisi = document.getElementById("edisiBarang").value;
    const stok = document.getElementById("stokBarang").value;

    
    if (kode === "" || nama === "" || sampul === "" || jenis === "" || edisi === "" || stok === "") {
        alert("Semua data termasuk sampul wajib diisi!");
        return;
    }

    
    dataBahanAjar.push({
        cover: "img/" + sampul, 
        kodeBarang: kode,
        namaBarang: nama,
        jenisBarang: jenis,
        edisi: edisi,
        stok: stok
    });


    tampilStok();
    alert("Data berhasil ditambahkan!");

    document.getElementById("kodeBarang").value = "";
    document.getElementById("namaBarang").value = "";
    document.getElementById("sampulBarang").value = "";
    document.getElementById("jenisBarang").value = "";
    document.getElementById("edisiBarang").value = "";
    document.getElementById("stokBarang").value = "";
}

window.addEventListener('load', tampilStok);



function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "block";
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "none";
    }
}

function daftar() {

    const nama = document.getElementById("regNama").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    
    if (nama === "" || email === "" || password === "") {
        alert("Semua data pendaftaran wajib diisi!");
        return; 
    }

    
    dataPengguna.push({
        id: dataPengguna.length + 1, 
        nama: nama,
        email: email,
        password: password,
        role: "Mahasiswa", 
        lokasi: "Belum diatur"
    });

    
    alert("Pendaftaran berhasil! Silakan login dengan email dan password Anda.");
    closeModal('registerModal');

   
    document.getElementById("regNama").value = "";
    document.getElementById("regEmail").value = "";
    document.getElementById("regPassword").value = "";
}

function cariTracking() {
    
    const noResi = document.getElementById("inputResi").value;
    const hasilDiv = document.getElementById("hasilTracking");

    
    hasilDiv.innerHTML = "";

    
    if (noResi === "") {
        hasilDiv.innerHTML = "<p style='color: red;'>Silakan masukkan nomor resi terlebih dahulu!</p>";
        return;
    }

    
    const data = dataTracking[noResi];

    
    if (data) {
        
        let htmlTampil = `
            <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; border: 1px solid #ddd;">
                <h3 style="margin-top: 0; color: #333;">Hasil Tracking: ${data.nomorDO}</h3>
                <p><strong>Nama Penerima:</strong> ${data.nama}</p>
                <p><strong>Status:</strong> <span style="color: blue;">${data.status}</span></p>
                <p><strong>Ekspedisi:</strong> ${data.ekspedisi}</p>
                <p><strong>Tanggal Kirim:</strong> ${data.tanggalKirim}</p>
                
                <h4 style="margin-bottom: 5px;">Riwayat Perjalanan:</h4>
                <ul style="padding-left: 20px; margin-top: 0;">
        `;

        
        data.perjalanan.forEach(item => {
            htmlTampil += `
                <li style="margin-bottom: 10px;">
                    <strong>${item.waktu}</strong><br>
                    ${item.keterangan}
                </li>
            `;
        });

        htmlTampil += `</ul></div>`;
        
        
        hasilDiv.innerHTML = htmlTampil;
        
    } else {
        
        hasilDiv.innerHTML = "<p style='color: red;'>Nomor resi tidak ditemukan. Silakan cek kembali!</p>";
    }
}


function fiturPengembangan() {
    alert("Mohon maaf, fitur ini masih dalam tahap pengembangan! 😔");
    
}

function tampilkanGreeting() {
    const jam = new Date().getHours();
    let sapaan;


    if (jam >= 5 && jam < 11) {
        sapaan = "Selamat Pagi 🌅"; 
    } else if (jam >= 11 && jam < 15) {
        sapaan = "Selamat Siang ☀️"; 
    } else if (jam >= 15 && jam < 19) {
        sapaan = "Selamat Sore 🌇"; 
    } else {
        sapaan = "Selamat Malam 🌙"; 
    }

    const elemenGreeting = document.getElementById("txtGreeting");
    if (elemenGreeting) {
        elemenGreeting.innerText = sapaan;
    }
}


window.addEventListener('load', tampilkanGreeting);