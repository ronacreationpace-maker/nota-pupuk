// ======================================
// DATA NOTA
// ======================================

let notaBelum = [];
let notaSudah = [];
let notaJoin = [];


// ======================================
// JUMLAH NOTA
// ======================================

function updateJumlah() {

    document.getElementById("jumlahBelum").textContent =
        notaBelum.length;

    document.getElementById("jumlahSudah").textContent =
        notaSudah.length;

    document.getElementById("jumlahJoin").textContent =
        notaJoin.length;
}


// ======================================
// MENU
// ======================================

function bukaBelumScan() {

    const daftar =
        document.getElementById("daftarNota");

    daftar.innerHTML = `

        <button
            class="btn-kembali"
            onclick="kembaliBeranda()"
        >
            ← KEMBALI
        </button>

        <div class="judul-halaman">

            <h2>🟢 BELUM DI SCAN</h2>

            <p>
                ${notaBelum.length} nota
            </p>

        </div>

    `;


    if (notaBelum.length === 0) {

        daftar.innerHTML += `

            <div class="kosong">

                <div class="kosong-icon">
                    🎉
                </div>

                <h3>
                    Semua Nota Sudah Digunakan
                </h3>

                <p>
                    Tidak ada nota yang
                    belum di-scan.
                </p>

            </div>

        `;

        return;

    }


    notaBelum.forEach(function(nota) {

        const kartu =
            document.createElement("div");


        kartu.className =
            "nota-card";


        kartu.innerHTML = `

            <div class="nota-header">

                <strong>
                    NOTA ${nota.nomor}
                </strong>

                <span class="status-belum">
                    BELUM DI SCAN
                </span>

            </div>


            <img
                src="${nota.gambar}"
                class="gambar-nota"
            >


            <button
                class="btn-sudah-scan"
                onclick="tandaiSudahScan('${nota.id}')"
            >

                ✅ SUDAH SCAN

            </button>


            <button
                class="btn-join"
                onclick="tandaiJoinTeman('${nota.id}')"
            >

                🤝 JOIN TEMAN

            </button>

            <button
            class="btn-hapus-nota"
             onclick="hapusNota('${nota.id}', 'belum')"
            >
                 🗑️ HAPUS NOTA
            </button>

        `;


        daftar.appendChild(kartu);

    });


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}
function bukaSudahScan() {

    const daftar =
        document.getElementById("daftarNota");

    daftar.innerHTML = "";

    daftar.innerHTML = `

    <button
        class="btn-kembali"
        onclick="kembaliBeranda()"
    >
        ← KEMBALI
    </button>

    <div class="judul-halaman">
        <h2>✅ SUDAH DI SCAN</h2>
        <p>${notaSudah.length} nota</p>
    </div>

`;


    if (notaSudah.length === 0) {

        daftar.innerHTML = `

            <div class="kosong">

                <div class="kosong-icon">
                    ✅
                </div>

                <h3>
                    Belum Ada Nota
                </h3>

                <p>
                    Nota yang sudah di-scan
                    akan muncul di sini.
                </p>

            </div>

        `;

        return;

    }


    notaSudah.forEach(function(nota) {

        const kartu =
            document.createElement("div");


        kartu.className =
            "nota-card nota-sudah";


        kartu.innerHTML = `

            <div class="nota-header">

                <strong>
                    NOTA ${nota.nomor}
                </strong>

                <span class="status-sudah">
                    SUDAH DI SCAN
                </span>

            </div>


            <img
                src="${nota.gambar}"
                class="gambar-nota"
            >

<div class="info-scan">

    📅 ${nota.tanggalScan || "-"}
    <br>

    🕐 ${nota.jamScan || "-"}

</div>

<button
    class="btn-hapus-nota"
    onclick="hapusNota('${nota.id}', 'sudah')"
>
    🗑️ HAPUS NOTA
</button>

        `;


        daftar.appendChild(kartu);

    });

}


function bukaJoinTeman() {

    const daftar =
        document.getElementById("daftarNota");


    daftar.innerHTML = `

        <button
            class="btn-kembali"
            onclick="kembaliBeranda()"
        >
            ← KEMBALI
        </button>

        <div class="judul-halaman">

            <h2>🤝 JOIN TEMAN</h2>

            <p>
                ${notaJoin.length} nota
            </p>

        </div>

    `;


    // Jika belum ada nota
    if (notaJoin.length === 0) {

        daftar.innerHTML += `

            <div class="kosong">

                <div class="kosong-icon">
                    🤝
                </div>

                <h3>
                    Belum Ada Nota Join
                </h3>

                <p>
                    Nota yang di-join dengan
                    teman akan muncul di sini.
                </p>

            </div>

        `;

        return;

    }


    // ==================================
    // KELOMPOKKAN BERDASARKAN NAMA
    // ==================================

    const kelompok = {};


    notaJoin.forEach(function(nota) {

        const nama =
            nota.namaTeman || "Tanpa Nama";


        if (!kelompok[nama]) {

            kelompok[nama] = [];

        }


        kelompok[nama].push(nota);

    });


    // ==================================
    // TAMPILKAN KELOMPOK
    // ==================================

    Object.keys(kelompok).forEach(function(nama) {

        const group =
            document.createElement("div");


        group.className =
            "kelompok-teman";


        group.innerHTML = `

            <div class="header-teman">

                <div>

                    👤
                    <strong>
                        ${nama}
                    </strong>

                </div>

                <span>
                    ${kelompok[nama].length} nota
                </span>

            </div>

        `;


        kelompok[nama].forEach(function(nota) {

            const kartu =
                document.createElement("div");


            kartu.className =
                "nota-card";


            kartu.innerHTML = `

                <div class="nota-header">

                    <strong>
                        NOTA ${nota.nomor}
                    </strong>

                    <span class="status-join">
                        🤝 JOIN
                    </span>

                </div>


                <img
                    src="${nota.gambar}"
                    class="gambar-nota"
                >


                <div class="nama-teman">

                    Join dengan:
                    <strong>
                        ${nota.namaTeman}
                    </strong>

                    <button
                        class="btn-edit-nama"
                        onclick="editNamaTeman('${nota.id}')"
                    >
                        ✏️ EDIT NAMA
                    </button>

                    <button
                         class="btn-batal-join"
                          onclick="batalJoin('${nota.id}')"
                    >
                        ↩️ BATAL JOIN
                    </button>
<button
    class="btn-hapus-nota"
    onclick="hapusNota('${nota.id}', 'join')"
>
    🗑️ HAPUS NOTA
</button>

                </div>

            `;


            group.appendChild(kartu);

        });


        daftar.appendChild(group);

    });


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

function editNamaTeman(id) {

    const nota =
        notaJoin.find(function(nota) {

            return nota.id === id;

        });


    if (!nota) {

        return;

    }


    const namaBaru =
        prompt(
            "UBAH NAMA TEMAN\n\n" +
            "Nama saat ini: " +
            nota.namaTeman +
            "\n\n" +
            "Masukkan nama baru:",
            nota.namaTeman
        );


    if (!namaBaru) {

        return;

    }


    nota.namaTeman =
        namaBaru.trim();


    // Simpan perubahan
    simpanData();


    // Tampilkan ulang
    bukaJoinTeman();

}

// ======================================
// PILIH PDF
// ======================================

function pilihPDF() {

    document.getElementById("filePDF").click();

}


// ======================================
// PDF DIPILIH
// ======================================

async function pdfDipilih(event) {

    const file = event.target.files[0];

    if (!file) {
        return;
    }

    if (file.type !== "application/pdf") {

        alert("File yang dipilih bukan PDF.");

        return;
    }


    try {

        // ==============================
        // BACA FILE PDF
        // ==============================

        const arrayBuffer = await file.arrayBuffer();

        const pdf = await pdfjsLib.getDocument({
            data: arrayBuffer
        }).promise;



        // ==============================
        // PROSES SETIAP HALAMAN
        // ==============================

        for (let nomorHalaman = 1;
             nomorHalaman <= pdf.numPages;
             nomorHalaman++) {


            const halaman =
                await pdf.getPage(nomorHalaman);


            // Skala gambar
            const viewport =
                halaman.getViewport({
                    scale: 1.5
                });


            // Canvas
            const canvas =
                document.createElement("canvas");

            const context =
                canvas.getContext("2d");


            canvas.width =
                viewport.width;

            canvas.height =
                viewport.height;


            // Render PDF ke canvas
            await halaman.render({
                canvasContext: context,
                viewport: viewport
            }).promise;


            // Ubah canvas menjadi gambar
            const gambar =
                canvas.toDataURL("image/jpeg", 0.85);


            // Simpan nota
            notaBelum.push({

                id:
                    Date.now() +
                    "-" +
                    nomorHalaman,

                gambar:
                    gambar,

                nomor:
                     notaBelum.length + 1,

                status:
                    "belum",

                namaTeman:
                    ""
            });

        }


tampilkanNota();

updateJumlah();

simpanData();


        alert(
            "Berhasil!\n\n" +
            notaBelum.length +
            " nota berhasil dimasukkan."
        );

        document.getElementById("filePDF").value = "";

    } catch (error) {

        console.error(error);

        alert(
            "PDF gagal diproses.\n\n" +
            error.message
        );

    }

}


function tampilkanNota() {

    const daftar =
        document.getElementById("daftarNota");

   daftar.innerHTML = `

    <button
        class="btn-kembali"
        onclick="kembaliBeranda()"
    >
        ← KEMBALI
    </button>

    <div class="judul-halaman">
    <h2>🟢 BELUM DI SCAN</h2>
    <p>${notaBelum.length} nota</p>
    </div>

`;


    notaBelum.forEach(function(nota) {

        const kartu =
            document.createElement("div");

        kartu.className =
            "nota-card";


        kartu.innerHTML = `

            <div class="nota-header">

                <strong>
                    NOTA ${nota.nomor}
                </strong>

                <span class="status-belum">
                    BELUM DI SCAN
                </span>

            </div>


            <img
                src="${nota.gambar}"
                class="gambar-nota"
            >


            <button
                class="btn-sudah-scan"
                onclick="tandaiSudahScan('${nota.id}')"
            >

                ✅ SUDAH SCAN

            </button>

            <button
                class="btn-join"
                onclick="tandaiJoinTeman('${nota.id}')"
            >
               
              🤝 JOIN TEMAN

            </button>

            <button
            class="btn-hapus-nota"
            onclick="hapusNota('${nota.id}', 'belum')"
            >
                🗑️ HAPUS NOTA
            </button>


        `;


        daftar.appendChild(kartu);

    });

}

function tandaiSudahScan(id) {

    const index =
        notaBelum.findIndex(function(nota) {

            return nota.id === id;

        });


    if (index === -1) {

        return;

    }


    const nota =
        notaBelum[index];


    const yakin =
    confirm(
        "⚠️ KONFIRMASI\n\n" +
        "Pastikan barcode nota ini sudah berhasil digunakan.\n\n" +
        "Nota akan dipindahkan ke:\n" +
        "✅ SUDAH DI SCAN\n\n" +
        "Lanjutkan?"
    );


    if (!yakin) {

        return;

    }


// Hapus dari BELUM
notaBelum.splice(index, 1);


// Tambahkan ke SUDAH
nota.status =
    "sudah";


// Simpan tanggal scan
nota.tanggalScan =
    new Date().toLocaleDateString("id-ID");


// Simpan jam scan
nota.jamScan =
    new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit"
    });


// Masukkan ke SUDAH
notaSudah.push(nota);


tampilkanNota();

updateJumlah();

simpanData();
}

function tandaiJoinTeman(id) {

    const index =
        notaBelum.findIndex(function(nota) {

            return nota.id === id;

        });


    if (index === -1) {

        return;

    }


    const namaTeman =
        prompt(
            "JOIN DENGAN SIAPA?\n\n" +
            "Masukkan nama teman:"
        );


    if (!namaTeman) {

        return;

    }


    const nota =
        notaBelum[index];


    nota.status =
        "join";


    nota.namaTeman =
        namaTeman.trim();


    // Hapus dari BELUM
    notaBelum.splice(index, 1);


    // Masukkan ke JOIN
    notaJoin.push(nota);


    // Simpan
    simpanData();


    // Update jumlah
    updateJumlah();


    // Tampilkan ulang
    tampilkanNota();


    alert(
        "Nota berhasil dipindahkan.\n\n" +
        "Join dengan: " +
        nota.namaTeman
    );

}

// ======================================
// KEMBALI KE HALAMAN UTAMA
// ======================================

function kembaliBeranda() {

    const daftar =
        document.getElementById("daftarNota");

    daftar.innerHTML = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ======================================
// SIMPAN DATA
// ======================================

function simpanData() {

    localStorage.setItem(
        "notaBelum",
        JSON.stringify(notaBelum)
    );

    localStorage.setItem(
        "notaSudah",
        JSON.stringify(notaSudah)
    );

    localStorage.setItem(
        "notaJoin",
        JSON.stringify(notaJoin)
    );

}


// ======================================
// BACA DATA
// ======================================

function muatData() {

    const dataBelum =
        localStorage.getItem("notaBelum");

    const dataSudah =
        localStorage.getItem("notaSudah");

    const dataJoin =
        localStorage.getItem("notaJoin");


    if (dataBelum) {

        notaBelum =
            JSON.parse(dataBelum);

    }


    if (dataSudah) {

        notaSudah =
            JSON.parse(dataSudah);

    }


    if (dataJoin) {

        notaJoin =
            JSON.parse(dataJoin);

    }

}

// ======================================
// HAPUS SATU NOTA
// ======================================

function hapusNota(id, status) {

    const yakin =
        confirm(
            "⚠️ HAPUS NOTA?\n\n" +
            "Nota ini akan dihapus dari aplikasi.\n\n" +
            "Data yang sudah dihapus tidak bisa dikembalikan.\n\n" +
            "Lanjutkan?"
        );


    if (!yakin) {

        return;

    }


    let nota = null;


    // ==============================
    // CARI NOTA
    // ==============================

    if (status === "belum") {

        const index =
            notaBelum.findIndex(function(nota) {

                return nota.id === id;

            });


        if (index !== -1) {

            nota =
                notaBelum[index];

            notaBelum.splice(index, 1);

        }

    }


    if (status === "sudah") {

        const index =
            notaSudah.findIndex(function(nota) {

                return nota.id === id;

            });


        if (index !== -1) {

            nota =
                notaSudah[index];

            notaSudah.splice(index, 1);

        }

    }


    if (status === "join") {

        const index =
            notaJoin.findIndex(function(nota) {

                return nota.id === id;

            });


        if (index !== -1) {

            nota =
                notaJoin[index];

            notaJoin.splice(index, 1);

        }

    }


    if (!nota) {

        alert(
            "Nota tidak ditemukan."
        );

        return;

    }


    // ==============================
    // SIMPAN DATA
    // ==============================

    simpanData();


    // ==============================
    // UPDATE JUMLAH
    // ==============================

    updateJumlah();


    // ==============================
    // TAMPILKAN ULANG
    // ==============================

    if (status === "belum") {

        tampilkanNota();

    }


    if (status === "sudah") {

        bukaSudahScan();

    }


    if (status === "join") {

        bukaJoinTeman();

    }


    alert(
        "✅ Nota berhasil dihapus."
    );

}

// ======================================
// BATAL JOIN
// ======================================

function batalJoin(id) {

    const index =
        notaJoin.findIndex(function(nota) {

            return nota.id === id;

        });


    if (index === -1) {

        return;

    }


    const nota =
        notaJoin[index];


    const yakin =
        confirm(
            "⚠️ BATAL JOIN\n\n" +
            "Nota ini akan dikembalikan ke:\n" +
            "🟢 BELUM DI SCAN\n\n" +
            "Nama teman akan dihapus.\n\n" +
            "Lanjutkan?"
        );


    if (!yakin) {

        return;

    }


    // Hapus dari JOIN
    notaJoin.splice(index, 1);


    // Reset data
    nota.status =
        "belum";

    nota.namaTeman =
        "";


    // Masukkan kembali ke BELUM
    notaBelum.push(nota);


    // Simpan
    simpanData();


    // Update jumlah
    updateJumlah();


    // Tampilkan kembali halaman Join
    bukaJoinTeman();

}

// ======================================
// HAPUS SEMUA NOTA
// ======================================

function hapusSemuaNota() {

    const totalNota =
        notaBelum.length +
        notaSudah.length +
        notaJoin.length;


    if (totalNota === 0) {

        alert(
            "Tidak ada nota yang perlu dihapus."
        );

        return;

    }


    const yakin =
        confirm(
            "⚠️ HAPUS SEMUA NOTA?\n\n" +

            "Total nota: " +
            totalNota +
            "\n\n" +

            "Semua nota BELUM DI SCAN,\n" +
            "SUDAH DI SCAN, dan JOIN TEMAN\n" +
            "akan dihapus dari aplikasi.\n\n" +

            "Data yang sudah dihapus tidak bisa dikembalikan.\n\n" +

            "Lanjutkan?"
        );


    if (!yakin) {

        return;

    }


    // Kosongkan semua data

    notaBelum = [];

    notaSudah = [];

    notaJoin = [];


    // Hapus penyimpanan

    localStorage.removeItem("notaBelum");

    localStorage.removeItem("notaSudah");

    localStorage.removeItem("notaJoin");


    // Update jumlah

    updateJumlah();


    // Bersihkan daftar nota

    const daftar =
        document.getElementById("daftarNota");

    daftar.innerHTML = "";


    alert(
        "✅ Semua nota berhasil dihapus."
    );

}

// ======================================
// MULAI APLIKASI
// ======================================

muatData();

updateJumlah();

// ======================================
// SERVICE WORKER
// ======================================

if ("serviceWorker" in navigator) {

    window.addEventListener("load", function() {

        navigator.serviceWorker
            .register("./sw.js")
            .then(function() {

                console.log(
                    "Service Worker berhasil aktif."
                );

            })
            .catch(function(error) {

                console.error(
                    "Service Worker gagal:",
                    error
                );

            });

    });

}