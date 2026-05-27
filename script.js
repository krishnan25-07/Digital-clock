let clock = document.getElementById("time");
let date = document.getElementById("date");
let btn = document.getElementById("toggle-btn");
let is24hour = false;

btn.addEventListener("click",function(){
    is24hour = !is24hour;
})

function updateTime(){
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    if(is24hour){
         clock.innerText = `${hours}:${minutes}:${seconds}`;
    }
    else{
         let period = "AM";

         if(hours >= 12){
             period = "PM";
          }

         if(hours>12){
              hours = hours-12;
         }

         if(hours < 10){
               hours = "0" + hours;
         }

         if(minutes < 10){
             minutes = "0" + minutes;
         }

         if(seconds < 10){
             seconds = "0" + seconds;
         }
   
          clock.innerText = `${hours}:${minutes}:${seconds} ${period}`;
    }
    let day = now.getDate();
    let month = now.getMonth()+1;
    let year = now.getFullYear();

    date.innerText = `${day}/${month}/${year}`;
}

setInterval(updateTime,1000);
updateTime();