// ========================================
// CEK LOGIN
// ========================================

async function cekLogin() {

    const { data } = await db.auth.getSession();

    if (!data.session) {
        window.location.href = "login.html";
        return false;
    }

    return true;
}


// ========================================
// AMBIL ID DARI URL
// ========================================

const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");


if (!id) {

    alert("ID pusaka tidak ditemukan.");

    window.location.href = "dashboard.html";
}


// ========================================
// LOAD JENIS PUSAKA
// ========================================

async function loadJenis() {

    const { data, error } = await db
        .from("jenis_pusaka")
        .select("id, nama")
        .order("nama", { ascending: true });


    if (error) {

        console.error("ERROR LOAD JENIS:", error);

        alert("Jenis pusaka gagal dimuat.");

        return;

    }


    const select = document.getElementById("jenis");


    select.innerHTML = `
        <option value="">
            Pilih Jenis
        </option>
    `;


    data.forEach(jenis => {

        select.innerHTML += `
            <option value="${jenis.id}">
                ${jenis.nama}
            </option>
        `;

    });

}


// ========================================
// LOAD DATA PUSAKA
// ========================================

async function loadData() {

    const { data, error } = await db
        .from("pusaka")
        .select("*")
        .eq("id", id)
        .single();


    if (error) {

        console.error("ERROR LOAD DATA:", error);

        alert("Data pusaka tidak ditemukan.");

        window.location.href = "dashboard.html";

        return;

    }


    if (!data) {

        alert("Data pusaka tidak ditemukan.");

        window.location.href = "dashboard.html";

        return;

    }


    console.log("Data yang diedit:", data);


    // ====================================
    // ISI FORM
    // ====================================

    document.getElementById("kode").value =
        data.kode ?? "";

    document.getElementById("nama").value =
        data.nama ?? "";

    document.getElementById("jenis").value =
        data.jenis_id ?? "";

    document.getElementById("dapur").value =
        data.dapur ?? "";

    document.getElementById("tahun").value =
        data.tahun ?? "";

    document.getElementById("empu").value =
        data.empu ?? "";

    document.getElementById("pamor").value =
        data.pamor ?? "";

    document.getElementById("luk").value =
        data.luk ?? "";

    document.getElementById("warangka").value =
        data.warangka ?? "";

    document.getElementById("bahan").value =
        data.bahan ?? "";

    document.getElementById("sejarah").value =
        data.sejarah ?? "";

    document.getElementById("filosofi").value =
        data.filosofi ?? "";

    document.getElementById("makna").value =
        data.makna ?? "";

    document.getElementById("catatan").value =
        data.catatan ?? "";


    // ====================================
    // FOTO LAMA
    // ====================================

    const previewFoto =
        document.getElementById("previewFoto");


    if (data.foto) {

        previewFoto.src = data.foto;

    } else {

        previewFoto.src =
            "assets/images/default-keris.png";

    }

}


// ========================================
// PREVIEW FOTO BARU
// ========================================

document
    .getElementById("foto")
    .addEventListener("change", function () {

        const file = this.files[0];

        if (!file) {
            return;
        }


        const previewFoto =
            document.getElementById("previewFoto");


        previewFoto.src =
            URL.createObjectURL(file);

    });


// ========================================
// UPDATE DATA
// ========================================

document
    .getElementById("formPusaka")
    .addEventListener("submit", async function (e) {

        e.preventDefault();


        const button =
            this.querySelector('button[type="submit"]');


        // Cegah tombol diklik berkali-kali
        button.disabled = true;
        button.innerText = "Menyimpan...";


        try {


            // ====================================
            // AMBIL NILAI FORM
            // ====================================

            const kode =
                document.getElementById("kode").value.trim();

            const nama =
                document.getElementById("nama").value.trim();

            const jenis =
                document.getElementById("jenis").value;

            const dapur =
                document.getElementById("dapur").value.trim();

            const tahun =
                document.getElementById("tahun").value;

            const empu =
                document.getElementById("empu").value.trim();

            const pamor =
                document.getElementById("pamor").value.trim();

            const luk =
                document.getElementById("luk").value.trim();

            const warangka =
                document.getElementById("warangka").value.trim();

            const bahan =
                document.getElementById("bahan").value.trim();

            const sejarah =
                document.getElementById("sejarah").value.trim();

            const filosofi =
                document.getElementById("filosofi").value.trim();

            const makna =
                document.getElementById("makna").value.trim();

            const catatan =
                document.getElementById("catatan").value.trim();


            // ====================================
            // VALIDASI
            // ====================================

            if (!kode || !nama || !jenis) {

                alert(
                    "Kode, nama, dan jenis pusaka wajib diisi."
                );

                button.disabled = false;
                button.innerText = "Update Pusaka";

                return;

            }


            // ====================================
            // CEK KODE DUPLIKAT
            // ====================================

            const { data: kodeExist, error: kodeError } =
                await db
                    .from("pusaka")
                    .select("id")
                    .eq("kode", kode)
                    .neq("id", id)
                    .maybeSingle();


            if (kodeError) {

                console.error(
                    "ERROR CEK KODE:",
                    kodeError
                );

                alert(
                    "Gagal memeriksa kode pusaka."
                );

                button.disabled = false;
                button.innerText = "Update Pusaka";

                return;

            }


            if (kodeExist) {

                alert(
                    "Kode pusaka sudah digunakan. Silakan gunakan kode lain."
                );

                button.disabled = false;
                button.innerText = "Update Pusaka";

                return;

            }


            // ====================================
            // DATA YANG AKAN DIUPDATE
            // ====================================

            const updateData = {

                kode: kode,

                nama: nama,

                jenis_id: jenis,

                dapur: dapur,

                tahun: tahun || null,

                empu: empu,

                pamor: pamor,

                luk: luk,

                warangka: warangka,

                bahan: bahan,

                sejarah: sejarah,

                filosofi: filosofi,

                makna: makna,

                catatan: catatan

            };


            // ====================================
            // UPLOAD FOTO BARU
            // ====================================

            const fileFoto =
                document.getElementById("foto").files[0];


            if (fileFoto) {

                const namaFile =
                    Date.now() + "-" + fileFoto.name;


                const { error: uploadError } =
                    await db.storage
                        .from("pusaka")
                        .upload(
                            namaFile,
                            fileFoto
                        );


                if (uploadError) {

                    console.error(
                        "ERROR UPLOAD FOTO:",
                        uploadError
                    );

                    alert(
                        "Foto gagal diupload: " +
                        uploadError.message
                    );

                    button.disabled = false;
                    button.innerText = "Update Pusaka";

                    return;

                }


                const { data: urlData } =
                    db.storage
                        .from("pusaka")
                        .getPublicUrl(namaFile);


                updateData.foto =
                    urlData.publicUrl;

            }


            // ====================================
            // UPDATE KE DATABASE
            // ====================================

            const { error: updateError } =
                await db
                    .from("pusaka")
                    .update(updateData)
                    .eq("id", id);


            if (updateError) {

                console.error(
                    "ERROR UPDATE:",
                    updateError
                );

                alert(
                    "Data gagal diperbarui: " +
                    updateError.message
                );

                button.disabled = false;
                button.innerText = "Update Pusaka";

                return;

            }


            // ====================================
            // BERHASIL
            // ====================================

            alert(
                "Data pusaka berhasil diperbarui."
            );


            window.location.href =
                "dashboard.html";


        } catch (error) {

            console.error(
                "ERROR:",
                error
            );


            alert(
                "Terjadi kesalahan saat memperbarui data."
            );


            button.disabled = false;
            button.innerText = "Update Pusaka";

        }

    });


// ========================================
// INISIALISASI
// ========================================

async function init() {

    const loginValid =
        await cekLogin();


    if (!loginValid) {
        return;
    }


    await loadJenis();

    await loadData();

}


init();