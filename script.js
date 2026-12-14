let h1 = document.querySelector("#container-heading");
let btn = document.querySelector(".container button");
let flag = true;

btn.addEventListener("click", () => {
  if (flag) {
    h1.style.translate = "-100px 0px";
    btn.textContent = "Right";
  } else {
    h1.style.translate = "100px 0px";
    btn.textContent = "Left";
  }

  flag = !flag;
});

h1.addEventListener("click", () => {
  if (flag) {
    btn.style.translate = "-100px 0px";
    btn.textContent = "Right";
  } else {
    btn.style.translate = "100px 0px";
    btn.textContent = "Left";
  }

  flag = !flag;
});
