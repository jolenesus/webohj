const lomake = document.getElementById("ilmoittautumislomake");
const vahvistus = document.getElementById("vahvistus");

lomake.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!lomake.checkValidity()) {
        lomake.reportValidity();
        return;
    }

    vahvistus.textContent =
        "Ilmoittautuminen valmis! Tämä on esittelyversio, eikä tietoja ole lähetetty seuralle.";

    lomake.reset();
});