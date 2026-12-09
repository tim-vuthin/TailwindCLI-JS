// Number, Array, String, Object, Function, Boolean
let id = 1;
let name = "Dara";
let gender = "Male";
let score1 = 99.99;
let score2 = 99.99;
let score3 = 99.99;
let score4 = 99.99;
let score5 = 99.99;
let grade;

let total_score = score1 + score2 + score3 + score4 +score5;
let average = total_score / 5;

if(average >= 90){
    grade = "A";
}else if(average >= 80){
    grade = "B";
}else if(average >= 70){
    grade = "C";
}else if(average >= 60){
    grade = "D";
}else if(average >= 50){
    grade = "E";
}else{
    grade = "F";
}

console.log("ID         : "+id);
console.log("Name       : "+name);
console.log("Gender     : "+gender);
console.log("Total Score: "+total_score.toFixed(2));
console.log("Average    : "+average.toFixed(2));
console.log("Grade      : "+grade);