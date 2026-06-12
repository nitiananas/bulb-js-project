const bulb=document.querySelector(".bulb");
const btn=document.querySelector("button");
//            way 1
//let flag=true;
// btn.addEventListener("click",()=>{
//    if(flag){
//      bulb.style.backgroundColor = "yellow";
//      btn.innerText = "OFF";
//      flag=false;
//    }else{
//         bulb.style.backgroundColor = "transparent";
//         btn.innerText = "ON";
//         flag=true;
//    }
// })
//             way2
btn.addEventListener("click", () => {
   if(bulb.classList.toggle("lightup")){
        btn.textContent="OFF";
   }else{
        btn.textContent = "ON";
   }
    
});