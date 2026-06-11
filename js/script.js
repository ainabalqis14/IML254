let slides = document.getElementsByClassName("slides");

if(slides.length > 0){

let slideIndex = 1;

showSlide(slideIndex);

setInterval(function(){

slideIndex++;

showSlide(slideIndex);

}, 4000);

function changeSlide(n){

slideIndex += n;

showSlide(slideIndex);
}

function currentSlide(n){

slideIndex = n;

showSlide(slideIndex);
}


function showSlide(n){

let slides =
document.getElementsByClassName("slides");

let dots =
document.getElementsByClassName("dot");

if(n > slides.length){

slideIndex = 1;
}

if(n < 1){

slideIndex = slides.length;
}

for(let i=0;i<slides.length;i++){

slides[i].style.display="none";
}

for(let i=0;i<dots.length;i++){

dots[i].className =
dots[i].className.replace(" active","");
}

slides[slideIndex-1].style.display="block";

if(dots.length > 0){

dots[slideIndex-1].className += " active";
}
}
}



let topBtn = document.getElementById("topBtn");

if(topBtn){

window.addEventListener("scroll", function(){

if(window.scrollY > 300){

topBtn.style.display = "block";

}else{

topBtn.style.display = "none";
}
});

topBtn.addEventListener("click", function(){

window.scrollTo({

top:0,

behavior:"smooth"
});
});
}