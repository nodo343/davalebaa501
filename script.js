
document.getElementById("btn816").addEventListener("click", function(){
    document.getElementById("p816").textContent = "ახალი ტექსტი";
});


document.getElementById("btn817").addEventListener("click", function(){
    let a = Number(document.getElementById("p817a").textContent);
    let b = Number(document.getElementById("p817b").textContent);
    console.log(a + b);
});


document.getElementById("btn818").addEventListener("click", function(){
    let a = Number(document.getElementById("p818a").textContent);
    let b = Number(document.getElementById("p818b").textContent);
    let c = Number(document.getElementById("p818c").textContent);
    document.getElementById("div818").textContent = a + b + c;
});


document.getElementById("btn819").addEventListener("click", function(){
    let p = document.getElementById("p819");
    p.textContent = Number(p.textContent) + 10;
});


document.getElementById("btn820").addEventListener("click", function(){
    let p = document.getElementById("p820");
    p.textContent += "!";
});


let myElem = document.querySelector("#elem22");
myElem.innerHTML = "<i>new text</i>";
console.log(myElem.innerHTML);
myElem.textContent = "<i>new text</i>";
console.log(myElem.textContent);


document.getElementById("btn823").addEventListener("click", function(){
    document.getElementById("p823").innerHTML = "<b>ახალი ტექსტი</b>";
});


let myElem24 = document.getElementById("elem24");
console.log(myElem24.id);
console.log(myElem24.type);
myElem24.type = "submit";


document.getElementById("btn825").addEventListener("click", function(){
    console.log(document.getElementById("myEmail").type);
});


document.getElementById("btn826").addEventListener("click", function(){
    document.getElementById("myEmail").type = "submit";
});


document.getElementById("btn827").addEventListener("click", function(){
    let link = document.getElementById("link27");
    document.getElementById("p827").textContent = link.href;
});


document.getElementById("btn828").addEventListener("click", function(){
    let link = document.getElementById("link28");
    link.textContent += " (" + link.href + ")";
});


document.getElementById("btn829").addEventListener("click", function(){
    let img = document.getElementById("img29");
    document.getElementById("p829").textContent = img.src;
});


document.getElementById("btn830").addEventListener("click", function(){
    document.getElementById("img30").width = 300;
});


document.getElementById("btn831").addEventListener("click", function(){
    let img = document.getElementById("img31");
    img.width = img.width * 2;
});


let img1 = "https://via.placeholder.com/200";
let img2 = "https://via.placeholder.com/300";

document.getElementById("btn832a").addEventListener("click", function(){
    document.getElementById("img32").src = img1;
});

document.getElementById("btn832b").addEventListener("click", function(){
    document.getElementById("img32").src = img2;
});