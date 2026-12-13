
function openEnvelope() {

    const envelope = document.getElementById("envelope");

    envelope.classList.toggle("open");

}


function sayYes() {

    document.getElementById("response").innerHTML =
        "YAYYYY!! You made me so happy! 💗🥹";

}

function sayNo() {

    const noButton = document.getElementById("noButton");

    noButton.innerHTML = "YES! 💗";

    noButton.style.backgroundColor = "#d65f91";

    noButton.onclick = sayYes;

    document.getElementById("response").innerHTML =
        "Hehe, you really thought NO was an option? 😭💕";

}
