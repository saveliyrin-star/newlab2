const form = document.getElementById("loginForm");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const closeBtn = document.getElementById("closeBtn");
const userName = document.getElementById("userName");


form.addEventListener("submit", function(event) {
    event.preventDefault();

    let firstname = document.getElementById("firstname").value;


    userName.textContent = firstname;

    
    modal.style.display = "block";
});


closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});


closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});


window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});
