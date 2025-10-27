const incrementBtn = document.getElementById("incrementBtn");
console.log(incrementBtn);
let counter = 0;
incrementBtn.addEventListener("click", function () {
  //   console.log("clicking");
  const result = document.getElementById("result");
  counter = counter + 1;
  result.textContent = counter;
});
const decrementBnt = document.getElementById("decrementBtn");
decrementBnt.addEventListener("click", function () {
  if (counter > 0) {
    counter = counter - 1;
  }
  result.textContent = counter;
});

const incrementBtnby5 = document.getElementById("incrementBtnby5");
incrementBtnby5.addEventListener("click", function () {
  counter = counter + 5;
  result.textContent = counter;
});

const decrementBtnby5 = document.getElementById("decrementBtnby5");
decrementBtnby5.addEventListener("click", function () {
  if (counter > 4) {
    counter = counter - 5;
  }
  result.textContent = counter;
});

const reset = document.getElementById("reset");
reset.addEventListener("click", function () {
  counter = 0;
  result.textContent = counter
});
console.log("doing another work before completing the button work");
