// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
        navigation.classList.toggle("show");

        const isOpen = navigation.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}


// SEDONDON COLOUR EXPLORER

const colourButtons = document.querySelectorAll(".colour-button");
const selectedColour = document.getElementById("selected-colour");
const colourDescription = document.getElementById("colour-description");
const colourImage = document.getElementById("colour-image");

const colourData = {
    Green: {
        description: "Green is a fresh and elegant choice for your family celebration.",
        image: "images/collections/green-preview.png"
    },

    Blue: {
        description: "Blue is a calm and classic choice for a coordinated family look.",
        image: "images/collections/blue-preview.png"
    },

    Purple: {
        description: "Purple brings a graceful touch to your Raya celebration.",
        image: "images/collections/purple-preview.png"
    }
};

colourButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const colour = button.dataset.colour;
        const selected = colourData[colour];

        if (selectedColour && colourDescription && colourImage && selected) {
            selectedColour.textContent = colour + " Collection";
            colourDescription.textContent = selected.description;
            colourImage.src = selected.image;
            colourImage.alt = colour + " outfit collection preview";

            document.getElementById("colour-result").scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});