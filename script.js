function generateQR() {
    let text = document.getElementById("qr-input").value;
    let qrBox = document.getElementById("qr-box");
    let downloadBtn = document.getElementById("download-btn");

    if (text.trim() === "") {
        alert("Please enter a valid text or URL");
        return;
    }

    qrBox.innerHTML = ""; 

    new QRCode(qrBox, {
        text: text,
        width: 200,
        height: 200
    });

    downloadBtn.style.display = "block";
}

function downloadQR() {
    let img = document.querySelector("#qr-box img");

    if (!img) {
        alert("Please generate a QR code first");
        return;
    }

    let link = document.createElement("a");
    link.href = img.src;
    link.download = "qr-code.png";
    link.click();
}
