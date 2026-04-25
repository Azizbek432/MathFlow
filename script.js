const add1 = document.getElementById("add1");
const add2 = document.getElementById("add2");
const sub1 = document.getElementById("sub1");
const sub2 = document.getElementById("sub2");
const mul1 = document.getElementById("mul1");
const mul2 = document.getElementById("mul2");
const div1 = document.getElementById("div1");
const div2 = document.getElementById("div2");
const mod1 = document.getElementById("mod1");
const mod2 = document.getElementById("mod2");
const pow1 = document.getElementById("pow1");
const pow2 = document.getElementById("pow2");
const addBtn = document.getElementById("addBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");
const modBtn = document.getElementById("modBtn");
const powBtn = document.getElementById("powBtn");
const result1 = document.getElementById("result1");
const result2 = document.getElementById("result2");
const result3 = document.getElementById("result3");
const result4 = document.getElementById("result4");
const result5 = document.getElementById("result5");
const result6 = document.getElementById("result6");

addBtn.addEventListener("click", () => {
  let num1 = Number(add1.value);
  let num2 = Number(add2.value);

  let a = num1;
  let b = num2;

  let r = a + b;
  result1.textContent = `= ${r}`;
});

subBtn.addEventListener("click", () => {
  let num1 = Number(sub1.value);
  let num2 = Number(sub2.value);

  let a = num1;
  let b = num2;

  let r = a - b;
  result2.textContent = `= ${r}`;
});

mulBtn.addEventListener("click", () => {
  let num1 = Number(mul1.value);
  let num2 = Number(mul2.value);

  let a = num1;
  let b = num2;

  let r = a * b;
  result3.textContent = `= ${r}`;
});

divBtn.addEventListener("click", () => {
  let num1 = Number(div1.value);
  let num2 = Number(div2.value);

  let a = num1;
  let b = num2;

  let r = a / b;
  result4.textContent = `= ${r}`;
});

modBtn.addEventListener("click", () => {
  let num1 = Number(mod1.value);
  let num2 = Number(mod2.value);

  let a = num1;
  let b = num2;

  let r = a % b;
  result5.textContent = `= ${r}`;
});

powBtn.addEventListener("click", () => {
  let num1 = Number(pow1.value);
  let num2 = Number(pow2.value);

  let a = num1;
  let b = num2;

  let r = a ** b;
  result6.textContent = `= ${r}`;
});
