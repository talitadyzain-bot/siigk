// ========================================
// LOAD DETAIL PUSAKA
// ========================================

async function loadDetail() {

    // Ambil ID dari URL
    const params =
        new URLSearchParams(window.location.search);

    const id = params.get("id");


    // Jika ID tidak ada
    if (!id) {

        console.error("ID pusaka tidak ditemukan.");

        document.getElementById("namaPusaka").innerText =
            "Data tidak ditemukan.";

        return;

    }


    // Ambil data dari Supabase
    const { data, error } = await db
        .from("pusaka")
        .select(`
            *,
            jenis_pusaka(nama)
        `)
        .eq("id", id)
        .single();


    // Jika error
    if (error) {

        console.error(
            "ERROR LOAD DETAIL:",
            error
        );

        document.getElementById("namaPusaka").innerText =
            "Data tidak ditemukan.";

        return;

    }


    // Jika data tidak ada
    if (!data) {

        console.log("Data tidak ditemukan.");

        document.getElementById("namaPusaka").innerText =
            "Data tidak ditemukan.";

        return;

    }


    console.log("Detail pusaka:", data);



    // ========================================
    // DATA UTAMA
    // ========================================

    document.getElementById("namaPusaka").innerText =
        data.nama ?? "-";


    document.getElementById("kode").innerText =
        data.kode ?? "-";


    document.getElementById("jenis").innerText =
        data.jenis_pusaka?.nama ?? "-";


    document.getElementById("tahun").innerText =
        data.tahun ?? "-";


    document.getElementById("empu").innerText =
        data.empu ?? "-";



    // ========================================
    // KARAKTERISTIK
    // ========================================

    document.getElementById("dapur").innerText =
        data.dapur ?? "-";


    document.getElementById("pamor").innerText =
        data.pamor ?? "-";


    document.getElementById("luk").innerText =
        data.luk ?? "-";


    document.getElementById("warangka").innerText =
        data.warangka ?? "-";


    document.getElementById("bahan").innerText =
        data.bahan ?? "-";



    // ========================================
    // INFORMASI
    // ========================================

    document.getElementById("sejarah").innerText =
        data.sejarah ?? "-";


    document.getElementById("filosofi").innerText =
        data.filosofi ?? "-";


    document.getElementById("makna").innerText =
        data.makna ?? "-";


    document.getElementById("catatan").innerText =
        data.catatan ?? "-";



    // ========================================
    // FOTO
    // ========================================

    const foto =
        document.getElementById("fotoPusaka");


    if (data.foto) {

        foto.src = data.foto;

    } else {

        foto.src =
            "assets/images/default-keris.png";

    }



    // ========================================
    // TOMBOL KEMBALI
    // ========================================

    const tombolKembali =
        document.getElementById("tombolKembali");


    if (
        document.referrer &&
        document.referrer.includes("dashboard.html")
    ) {

        tombolKembali.href =
            "dashboard.html";

    } else {

        tombolKembali.href =
            "index.html";

    }



    // ========================================
    // QR CODE
    // ========================================

    const qrContainer =
        document.getElementById("qrcode");


    if (qrContainer) {

        qrContainer.innerHTML = "";


        new QRCode(qrContainer, {

            text: window.location.href,

            width: 150,

            height: 150

        });

    }

}


// ========================================
// JALANKAN
// ========================================

loadDetail();