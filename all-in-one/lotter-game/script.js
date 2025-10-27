const pickNumberBtn = document.getElementById("pickNumberBtn");
const result = document.getElementById("result");
const boxcontainer = document.getElementById("boxcontainer");
const tick = new Audio("tap.wav");
const completed = new Audio("completed.wav");
const gift = [
  "₹100 Cash",
  "toy Car",
  "Chocolate Box",
  "₹500 Cash",
  "Smartphone Cover",
  "Book",
  "Headphones",
  "₹50 Cash",
  "Gift Voucher",
  "Watch",
  "Teddy bear",
  "bluetooth speaker",
  "Movie ticket",
  "₹200 Cash",
  "Puzzel game",
  "Perfume",
  "Sunglasses",
  "₹1000 Cash",
  "Board game",
  "Fitness Board",
  "Digital lock ",
  "Lamp",
  "Shopping voucher",
  "Laptop bag",
  "Wireless mouse",
  "Travel Mug",
  "Notebook Set",
  "Gaming mousepad",
  "₹250 Cash",
  "Keychain",
  "Water bottel",
  "Portable charger",
  "Desk organizer",
  "Cooking set",
  "Action figure",
  "₹300 Cash ",
  "Travel pillow",
  "Mini backpack",
  "Personlized mug",
  "Gaming Controller",
  "Camera strap",
  "Toy robot",
  "₹750 Cash",
  "soprt Equiments",
  "Pen set",
  "Bluetooth earbuds",
  "Digital photo frame",
  "Wallet",
  "Backpack",
  "gift Hamper",
];

pickNumberBtn.addEventListener("click", function () {
  for (let i = 1; i < 50; i++) {
    document.getElementById(i).classList.remove("winningBox");
  }
  result.textContent = "please wait...";
  // setTimeout(function () {
  //   let RandomNum = Math.random() * 50;
  //   let drawnNumber = Math.floor(RandomNum + 1);
  //   let gift1 = gift[drawnNumber - 1];
  //   result.textContent = `You got the lucky number ${drawnNumber} and you won ${gift1}`;
  //   document.getElementById(drawnNumber).classList.add("winningBox");
  // }, 5000);

  let SecondsCount = 0;
  const Intervalid = setInterval(function () {
    tick.pause();
    tick.currentTime = 0;
    tick.play();
    SecondsCount = SecondsCount + 1;
    const randomBox = Math.floor(Math.random() * 50) + 1;
    console.log(randomBox);
    for (let i = 1; i <= 50; i++) {
      if (i == randomBox) {
        document.getElementById(i).classList.add("highlatedbox");
      } else {
        document.getElementById(i).classList.remove("highlatedbox");
      }
    }

    if (SecondsCount == 5) {
      let RandomNum = Math.random() * 50;
      let drawnNumber = Math.floor(RandomNum + 1);
      let gift1 = gift[drawnNumber - 1];
      result.textContent = `You got the lucky number ${drawnNumber}, and you won ${gift1}`;
      document.getElementById(randomBox).classList.remove("highlatedbox");
      document.getElementById(drawnNumber).classList.add("winningBox");
      completed.pause();
      completed.currentTime = 0;
      completed.play();
      clearInterval(Intervalid);
    }
  }, 1000);
});

gift.forEach(function (value, i) {
  const boxElement = `<div class="box" id=${i + 1}>${i + 1}. ${value}</div>`;
  boxcontainer.insertAdjacentHTML("beforeend", boxElement);
});
