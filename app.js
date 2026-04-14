//dom - document object model

//html elementlariga ulaniw 

// html tag lariga ulaniw
const title_with_html_tags = document.getElementsByTagName('h2')
// consol.log(title_with_html_tags);

// html tag lariga class yordamida ulaniw 
const title_with_class = document.getElementsByClassName('title') 
// consol.log(title_with_class);
// html tag lariga id yordamida ulaniw 
const title_with_id = document.getElementById('myTitle')
console.log(title_with_id)

// QUERY SELECTOR YORDAMIDA HTML ELEMENTLARIGA ULANISH
const title_with_query_selector = document.querySelector(".title");
console.log(title_with_query_selector);

const text = document.createElement("p");
text.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.";
document.body.appendChild(text);
//appendChild - html tag lari ichiga yangi element qo'shish uchun ishlatiladi.

// Js da html elementlariha style qo'wiw
const secondTitle = document.querySelector('#secondTitle')
secondTitle.style.color = 'red';
secondTitle.style.fontSize ='16px';
secondTitle.style.textAlign = 'center'
secondTitle.style.fontFamily = 'system-ui'