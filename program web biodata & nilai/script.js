// === UPDATE BIODATA ===
function updateProfile() {
    document.getElementById("namaDisplay").innerText =
        document.getElementById("namaInput").value;

    document.getElementById("nimDisplay").innerText =
        document.getElementById("nimInput").value;

    document.getElementById("jkDisplay").innerText =
        document.getElementById("jkInput").value;

    document.getElementById("prodiDisplay").innerText =
        document.getElementById("prodiInput").value;

    alert("Profil berhasil diperbarui!");
}


// === HITUNG NILAI ===
function hitungGrade() {
    let tugas = parseFloat(document.getElementById("ntugas").value) || 0;
    let kuis = parseFloat(document.getElementById("nkuis").value) || 0;
    let uts = parseFloat(document.getElementById("nuts").value) || 0;
    let uas = parseFloat(document.getElementById("nuas").value) || 0;
    let absen = parseFloat(document.getElementById("nabsen").value) || 0;

    let total = (tugas * 0.20) + (kuis * 0.15) + (uts * 0.25) + (uas * 0.35) + (absen * 0.05);

    let grade = "";
    if (total > 81) grade = "A";
    else if (total > 70) grade = "B";
    else if (total > 60) grade = "C";
    else grade = "D";

    document.getElementById("hasilMatkul").innerText =
        document.getElementById("matkul").value;

    document.getElementById("hasilTotal").innerText = total.toFixed(2);
    document.getElementById("hasilGrade").innerText = grade;
}