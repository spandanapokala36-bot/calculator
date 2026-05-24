btn=document.querySelectorAll(".btn");
disp=document.querySelector(".display")
let x="";
btn.forEach((bth1)=>{
    bth1.addEventListener('click',()=>{
        console.log(bth1.innerText);
        if(bth1.innerText=='='){
        if(x=="") return;
        try{
            let t = eval(x);
            disp.innerText = t;
            x = t.toString();
        }
        catch{
         disp.innerText = "Error";
            x = "";
        }
        return;
        }
         if(bth1.innerText=="AC"){
            x="";
            disp.innerText=0;
            return 
         }
         if(bth1.innerText=="DEL"){
            x=x.slice(0,-1);
            disp.innerText=x || 0;
            return;
         }
        x+=bth1.innerText;
        disp.innerText=x;
    });
});

document.addEventListener("keydown",(e)=>{
     e.preventDefault();   
    console.log(e.key);
        if(e.key=='Enter'){
          if(x=="") return;

        try{
            let t = eval(x);
            disp.innerText = t;
            x = t.toString();
        }
        catch{
            disp.innerText = "Error";
            x = "";
        }

   return;
        }
         if(e.key=="Escape"){
            x="";
            disp.innerText=0;
            return 
         }
         if(e.key=="Backspace"){
            x=x.slice(0,-1);
            disp.innerText=x || 0;
            return;

         }

    const validKeys = "0123456789+-*/.";
    if(validKeys.includes(e.key)) {
    x += e.key;
    disp.innerText = x;
}
})

