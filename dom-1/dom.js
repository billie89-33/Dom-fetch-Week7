let numJsd = 0;


const Jsd12 = document.getElementById("jsdTag");
const btn = document.getElementById("changeBtn");


const incdec = document.getElementById("displayNumber");


document.getElementById("plus").addEventListener("click",() => {
  numJsd++;
  displayNumber.textContent = numJsd;
});

document.getElementById("dec").addEventListener("click",() => {
    if( numJsd > 0){
  numJsd--;
  displayNumber.textContent = numJsd;
  }
});


btn.addEventListener("click", () => {

     if (Jsd12.style.color !== "black" && Jsd12.style.color !== "") {
    Jsd12.style.color = "black"; 
  } else {
  
  
    if (numJsd >= 5) {
      Jsd12.style.color = "red";
    } else if (numJsd >= 3) {
      Jsd12.style.color = "pink";
    } else {
      
    }
  
}


    /*
     if (Jsd12.style.backgroundColor === "green") {
        Jsd12.innerText = "JSD12";
        Jsd12.style.backgroundColor = "";    
        Jsd12.style.color = "";    
        Jsd12.style.width = "auto";
    } else {
        Jsd12.style.backgroundColor = "green";
        Jsd12.style.color = "pink";
        Jsd12.style.fontWeight = "bold";
        Jsd12.innerText = "Bank";
        Jsd12.style.width = "fit-content";
    } 
        */
        
});

   