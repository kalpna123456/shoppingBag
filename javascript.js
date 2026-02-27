   let myWork = JSON.parse(localStorage.getItem("countNumber")) || [];

document.getElementById("btnWork").innerText = myWork.length;


let buttons = document.querySelectorAll(".sec-btn");

buttons.forEach(function(btn){

    btn.addEventListener("click", function(){

        let parent = btn.closest(".sec-part-img");

        let product = {
            title: parent.querySelector("span").innerText,
            subtitle: parent.querySelector("h3").innerText,
            desc: parent.querySelector("p").innerText,
            img: parent.querySelector("img").src,
        };

        myWork.push(product);

        localStorage.setItem("countNumber", JSON.stringify(myWork));

        document.getElementById("btnWork").innerText = myWork.length;

    });

});


// bag part
 myWork = JSON.parse(localStorage.getItem('countNumber')) || [];

let bagContainer = document.querySelector('#bagContainer');


function displayBag(){

    bagContainer.innerHTML = "";

myWork.forEach(function(item,index){

    let div = document.createElement("div");

    div.innerHTML = `
        <span>${item.title}</span>
        <h3>${item.subtitle}</h3>
        <p>${item.desc}</p>
        <img src="${item.img}" width="150">
       < br>
         <button onclick="deleteItem(${index})">Delete</button>
    `;

    bagContainer.appendChild(div);

});
}

function deleteItem(index){

    myWork.splice(index, 1);  // array se remove karega

    localStorage.setItem("countNumber", JSON.stringify(myWork));

    displayBag(); // dubara show karega updated list

}
displayBag();