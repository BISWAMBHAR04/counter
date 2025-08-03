let count = 0;

const countDisplay = document.getElementById("count");
const incrementBtn = document.querySelector(".increment");
const decrementBtn = document.querySelector(".decrement");
const resetBtn = document.querySelector(".reset");

incrementBtn.addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
});

decrementBtn.addEventListener("click", () => {
  count--;
  countDisplay.textContent = count;
});

resetBtn.addEventListener("click", () => {
  count = 0;
  countDisplay.textContent = count;
});
