function generateQR(){

let text=document.getElementById("qrText").value;
let qrImage=document.getElementById("qrImage");

if(text===""){
alert("Please enter text or URL");
return;
}

qrImage.src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data="+encodeURIComponent(text);

qrImage.style.display="block";

}
function downloadQR() {

    let qrImage = document.getElementById("qrImage");

    if (qrImage.src === "") {
        alert("Generate a QR Code first!");
        return;
    }

    let link = document.createElement("a");
    link.href = qrImage.src;
    link.download = "QRCode.png";
    link.click();
}
function onScanSuccess(decodedText, decodedResult) {

    document.getElementById("scanResult").innerHTML =
    "Scanned Result: " + decodedText;

}

let html5QrCode = new Html5Qrcode("reader");

Html5Qrcode.getCameras().then(devices => {

    if (devices && devices.length) {

        html5QrCode.start(
            devices[0].id,
            {
                fps: 10,
                qrbox: 250
            },
            onScanSuccess
        );

    }

});
function resetQR() {

    document.getElementById("qrText").value = "";

    document.getElementById("qrImage").src = "";

    document.getElementById("qrImage").style.display = "none";

    document.getElementById("scanResult").innerHTML = "";

}