const popup = document.getElementById("popup");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");

openBtn.onclick = () => {
  popup.classList.add("show");
};

closeBtn.onclick = () => {
  popup.classList.remove("show");
};

window.onclick = (e) => {
  if (e.target === popup) {
    popup.classList.remove("show");
  }
};