var header = document.getElementById("div");

var btn = document.getElementsByClassName("btn");

for (let i = 0; i < btn.length; i++) {
  btn[i].addEventListener("click", function () {
    var current = document.getElementsByClassName("active");

    current[0].className = current[0].className.replace(" active", ""); //  remove the active class

    this.className += "  active"; // addd active class to clicked button and this refer to  btn[i].addEventListener("click", function(){
  });
}
