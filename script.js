let dob = document.getElementById("dob");
let today = document.getElementById("today");
let btn = document.getElementById("btn");
let myAge = document.getElementById("myAge");

let newDay;
let newMonth;
let newYear;

btn.addEventListener("click", () => {
  let dobValue = new Date(dob.value);
  let day = dobValue.getDate();
  let month = dobValue.getMonth()+1;
  let year = dobValue.getFullYear();

  let todayDate = new Date(today.value);
  let tDay = todayDate.getDate();
  let tMonth = todayDate.getMonth()+1;
  let tYear = todayDate.getFullYear();

  if (tDay < day) {
    let prevMonthDays = new Date(tYear, tMonth - 1, 0).getDate();
    tDay += prevMonthDays;
    tMonth--;
  } 
  if (tMonth < month) {
    tMonth += 12;
    tYear--;
  } 
    newDay = tDay - day;
    newMonth = tMonth - month;
    newYear = tYear - year;
  
  let age = newDay + " Day\n" + newMonth + " Month \n" + newYear+" Year"
//   console.log(age);
  myAge.innerText = age;
});
