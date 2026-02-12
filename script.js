const textareEl = document.getElementById("textarea");
const totalCounterEl = document.getElementById("total-counter");
const remaingCounterEl = document.getElementById("remaining-counter");

textareEl.addEventListener("keyup", () => {
  updateCounter();
});

updateCounter();
function updateCounter() {
  totalCounterEl.innerText = textareEl.value.length;
  remaingCounterEl.innerText =
    textareEl.getAttribute("maxlength") - textareEl.value.length;
}
