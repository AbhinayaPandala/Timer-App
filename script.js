var cTime=document.querySelector('#cTime')
var cDate=document.querySelector('#cDate')
var cDay=document.querySelector('#cDay')
setInterval(() => {
    let hr,min,sec,status
    hr=new Date().getHours()
    min=new Date().getMinutes()
    sec=new Date().getSeconds()
    status=hr<12 ? "AM" : "PM"
    hr=hr>12 ? hr-12 :hr
    hr=hr<10 ? `0${hr}`:hr
    min=min<10 ? `0${min}`:min
    sec=sec<10 ? `0${sec}`:sec
    cTime.innerHTML=`${hr}:${min}:${sec} ${status}`
}, 1000);
cDate.innerHTML=new Date().toLocaleDateString()
const days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
cDay.innerHTML=days[new Date().getDay()]