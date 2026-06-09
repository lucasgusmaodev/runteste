const cards = document.querySelectorAll(".video-card");

const modal = document.getElementById("videoModal");

const frame = document.getElementById("videoFrame");

const title = document.getElementById("videoTitle");

const description = document.getElementById("videoDescription");

const closeModal = document.getElementById("closeModal");

cards.forEach(card => {

    card.addEventListener("click", () => {

        const video = card.dataset.video;

        const videoTitle = card.dataset.title;

        const videoDescription =
        card.dataset.description;

        frame.src = video + "?autoplay=1";

        title.textContent = videoTitle;

        description.textContent =
        videoDescription;

        modal.classList.add("active");

    });

});

closeModal.addEventListener("click", () => {

    modal.classList.remove("active");

    frame.src = "";

});

modal.addEventListener("click", e => {

    if(e.target === modal){

        modal.classList.remove("active");

        frame.src = "";

    }

});