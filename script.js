const box1=document.querySelector(".box1");
const body=document.getElementById("body1");
box1.addEventListener(("click"),()=>{
    body.style.backgroundColor="red";
    const audio1=new Audio("Vintage.mp3");
    audio1.play();
})
const box2=document.querySelector(".box2")
box2.addEventListener(("click"),()=>{
    body.style.backgroundColor="purple";
    const audio1=new Audio("Scary.mp3");
    audio1.play();
})
const box3=document.querySelector(".box3")
box3.addEventListener(("click"),()=>{
    body.style.backgroundColor="yellow";
    const audio1=new Audio("Monster.mp3");
    audio1.play();
})
const box4=document.querySelector(".box4")
box4.addEventListener(("click"),()=>{
    body.style.backgroundColor="pink";
    const audio1=new Audio("4-Different.mp3");
    audio1.play();
})
const box5=document.querySelector(".box5")
box5.addEventListener(("click"),()=>{
    body.style.backgroundColor="green";
    const audio1=new Audio("Scary1.mp3");
    audio1.play();
})