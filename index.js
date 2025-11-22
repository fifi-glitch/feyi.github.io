document.addEventListener("DOMContentLoaded", function(e){
    let display=document.querySelector("#inner-box")

    document.querySelectorAll(".btn").forEach(function(btn){
        //console.log(btn)
        btn.onclick=function(event){
            display.innerText+=btn.innerText
        }
    })

    document.getElementById("btn-clear").onclick=function(event){
        let value=display.innerText
     //   console.log (value)
        display.innerText=value.substring(0,value.length-1)
    }

    document.getElementById("huhu").onclick=function(event){
        let value=display.innerText
     //   console.log (value)
        display.innerText=""


   }
   document.getElementById("btn-equals").onclick=function(event){
      let value=display.innerText
      let operation=null
      let values=null
      let answer=null

      if (value.includes("+")){
         values=value.split("+")
         operation="+"
      }else if (value.includes("-")){
         values=value.split("-")
         operation="-"
      }else if (value.includes("x")){
         values=value.split("x")
         operation="x"
      }else if (value.includes("÷")){
         values=value.split("÷")
         operation="÷"
      }

      let number1=Number(values[0])
      let number2=Number(values[1])

      if(operation==="+"){
        answer=number1 + number2
      }else if (operation==="-"){
        answer=number1 - number2
      }else if (operation==="x"){
        answer=number1 * number2
      }else if (operation==="÷"){
        answer=number1 / number2
        }

       display.innerText=answer

   }

   document.querySelectorAll(".operators").forEach(function(btn){
        //console.log(btn)
        btn.onclick=function(event){
            let value=display.innerText
            if(!value.includes(btn.innerText))
                display.innerText+=btn.innerText
        }
    })




})