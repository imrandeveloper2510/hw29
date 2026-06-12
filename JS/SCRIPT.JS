let input = document.getElementById("input");
let button = document.getElementById("button");
let missing = document.getElementById("missing");
let ok = document.getElementById("ok");
let input1 = document.getElementById("input1");
let button1 = document.getElementById("button1");
let missing1 = document.getElementById("missing1");
let ok1 = document.getElementById("ok1");
let ok2 = document.getElementById("ok2");
let box1 = document.getElementById("box1");
let box = document.getElementById("box");
let heading = document.getElementById("heading");
let ThankYou = document.getElementById("ThankYou");

button.addEventListener("click", function () {
    if (input.value == "") {
        missing.removeAttribute("hidden");

        ok.addEventListener("click", function () {
            missing.setAttribute("hidden", true);
        })


    }
    else {


        box1.style.display = "block";
        box.style.display = "none";
        heading.innerText = `Welcome, ${input.value}!`;


    }

})
button1.addEventListener("click", function () {
  if (input1.value.trim() === "" || isNaN(input1.value)) {

       
  missing1.removeAttribute("hidden");
        ok1.addEventListener("click", function () {
            missing1.setAttribute("hidden", true);

        })

    }
    else {
         ThankYou.removeAttribute("hidden");

        ok2.addEventListener("click", function () {
            ThankYou.setAttribute("hidden", true);

        })
    }

})