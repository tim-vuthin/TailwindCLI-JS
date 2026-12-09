let id = 1;
let name = "Dara";
let gender = "Male";
let Email =  "dara007@gmail.com";
let position = "IT";
let salary = 900;
let bonus;
let tax;

if(position === "IT"){
    bonus = 25;
}else if(position === "Manager"){
    bonus = 20;
}else{
    bonus  = 15;
}

if(salary >= 750){
    tax = 5;
}else if(salary >= 1500){
    tax = 10;
}else if(salary >= 2000){
    tax = 15;
}else{
    tax = 20;
}

let total_salary = salary + (salary * bonus)/100 - (salary*tax)/100;
