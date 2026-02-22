// Get search input
const searchInput = document.getElementById("searchInput");

// Get all course cards
const cards = document.querySelectorAll(".card");

// Add event listener
searchInput.addEventListener("keyup", function () {

    const searchValue = searchInput.value.toLowerCase();

    cards.forEach(function (card) {

        const cardText = card.innerText.toLowerCase();

        if (cardText.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});