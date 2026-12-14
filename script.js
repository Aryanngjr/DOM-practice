let h1 = document.querySelector("#container-heading");
let btn = document.querySelector(".container button");
let flag = true;

btn.addEventListener("click", () => {
  if (flag) btn.parentElement.style.backgroundColor = "blue";
  else btn.parentElement.style.backgroundColor = "black";

  flag = !flag;
});
