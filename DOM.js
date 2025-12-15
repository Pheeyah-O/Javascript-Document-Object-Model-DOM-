// EXAMINE THE DOUCUMENT OBJECTS
// console.dir(document);
console.log(document.domain);
console.log(document.URL);
console.log(document.title);
// document.title = 123;
console.log(document.doctype);
console.log(document.head);
console.log(document.body);
// console.log(document.all);
console.log(document.all[9]);
// document.all[9].textContent = "hello";
console.log(document.forms);
console.log(document.links);
console.log(document.forms[0]);
console.log(document.images);

// GETELEMENTBYID
const headerTitle = document.getElementById("header-title");
console.log(headerTitle);

const header = document.getElementById("main-header");
// headerTitle.textContent = "HELLO";
// headerTitle.innerText = "Goodbye";
console.log(headerTitle.textContent);
console.log(headerTitle.innerText);
// headerTitle.innerHTML = `<h3>Hello</h3>`;
header.style.borderBottom = "solid 3px black";

// GETELEMENTBYCLASSNAME
const items = document.getElementsByClassName("list-group-item");
console.log(items);
console.log(items[1]);
// items[1].textContent = "I'm index 1";
items[1].style.fontWeight = "bold";
items[1].style.backgroundColor = "yellow";

// items.style.backgroundColor = "blue";
// use for loop instead

for (let i = 0; i < items.length; i++) {
  items[i].style.backgroundColor = "gray";
}

// GETELEMENTBYTAGNAME

const li = document.getElementsByTagName("li");
console.log(li);
console.log(li[3]);
li[3].textContent = "I'm index 3";
li[3].style.fontWeight = "bold";
li[3].style.backgroundColor = "yellow";

// li.style.backgroundColor = "blue";
// use for loop instead

for (let i = 0; i < li.length; i++) {
  li[i].style.backgroundColor = "green";
  li[i].style.color = "white";
}

// QUERYSELECTOR: Use only for one item

const headerQuerySelector = document.querySelector("#main-header");
headerQuerySelector.style.border = "dotted 2px yellow";

const input = document.querySelector("input");
input.value = "Hello World";

const submit = document.querySelector('input[type = "submit"]');
submit.value = "SEND";

const itemQuerySelector = document.querySelector(".list-group-item");
itemQuerySelector.style.color = "red";

// using CSS pseudo-classes/selector
const lastItem = document.querySelector(".list-group-item:last-child");
lastItem.style.color = "black";

const secondItem = document.querySelector(".list-group-item:nth-child(2)");
secondItem.style.color = "purple";

// QUERYSELECTORALL: Use for multiples items
const title = document.querySelectorAll(".title");
console.log(title);
// title[0].textContent = "Hii";

const odd = document.querySelectorAll("li:nth-child(odd)");
const even = document.querySelectorAll("li:nth-child(even)");

for (let i = 0; i < odd.length; i++) {
  odd[i].style.backgroundColor = "gray";
  even[i].style.backgroundColor = "pink";
}
