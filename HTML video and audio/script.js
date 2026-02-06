var head = document.getElementById("one");
var back = document.getElementById("bdy");
var color = document.getElementById("three");
var clr = document.getElementById("colors");
var audio = document.getElementById("start");
var video = document.getElementById("myVideo"); // video reference

function btn() {
    head.textContent = "IT PLAYS AN IMPORTANT ROLE IN BUILDING A BETTER SOCIETY AND A STRONG NATION";
    back.style.backgroundColor = "gray";
    color.style.backgroundColor = "white";
    clr.style.backgroundColor = "white";

    //  both start together
    audio.play();
    video.play();
}