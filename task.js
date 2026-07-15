var inputText=document.querySelector('#inputText')
var lTime=document.querySelector('#lTime')
var btn=document.querySelector('#btn')
var totalSec = 0
var intervalId=null
btn.addEventListener('click',()=>{
    let tmp=Number.parseInt(inputText.value)
    totalSec=tmp*60
    intervalId=setInterval(()=>{
        if(totalSec==0){
            clearInterval(intervalId)
        }
        let min=Math.floor(totalSec/60)
        let sec=totalSec%60
        sec=sec<10 ? `0s{sec}`: sec
        min=min<10 ? `0s{min}`: min 
        lTime.innerHTML=`${min}:${sec}`
        totalSec-=1
    },1000);
})