var num1 = Math.floor(Math.random()*6) + 1;
var num2 = Math.floor(Math.random()*6) + 1;

var randimg1 = "images/dice" + num1 + ".png";
var randimg2 = "images/dice" + num2 + ".png";

var image1 = document.querySelectorAll("img")[0];
var image2 = document.querySelectorAll("img")[1];

image1.setAttribute("src",randimg1);
image2.setAttribute("src",randimg2);

if (num1 > num2){
      document.querySelector("h1").innerHTML ="Player 1 won!";
}
else if (num1 < num2){
      document.querySelector("h1").innerHTML ="Player 2 win!";
}
else{
      document.querySelector("h1").innerHTML ="Tie!";
}