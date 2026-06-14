 const Advice= document.querySelector("#Advice")
 const btn=document.querySelector("#btn")

function getAdvice() {
     let myHttp=new XMLHttpRequest()
myHttp.open("GET","https://api.adviceslip.com/advice")
myHttp.send()
myHttp.addEventListener("readystatechange", function () {
    if(myHttp.readyState===4&&myHttp.status===200){
        const data=JSON.parse(myHttp.response)
// console.log(data.slip.advice)
    Advice.textContent=data.slip.advice

    }})
}
getAdvice()

 btn.addEventListener("click",function(){
    getAdvice()
    
})