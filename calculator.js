const btns=document.querySelectorAll(".btn");
const inputbox=document.querySelector(".input");
const submitted=document.querySelector("#submitted")

btns.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        if(btn.value=="=") {
            inputbox.value=eval(inputbox.value);
        }
        else if(btn.value=="ac"){
            inputbox.value="";
        }
        else{
        inputbox.value=inputbox.value + btn.value;
        }
    })
})
