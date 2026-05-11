let arr=[
    [],
    [],
    []
]

let arr1=[
    [0,1,2,3],
    [1,0,1,2],
    [2,1,0,1]
]
for(let i=0;i<arr1.length;i++){
    document.write(arr1[i]+"<br>");

}


for(let i=0;i<11;i++){
    document.write(i+"<br>");
}

let num = prompt("Enter table number");
let length = prompt("Enter table length");

for(let i = 1; i <= length; i++) {
    document.write(num + " x " + i + " = " + (num * i) + "<br>");
}


var arr3=["mango","apple","banana","grapes"];
for(var i=0;i<arr3.length;i++){
    document.write(arr3[i]+"<br>");
}
for(var j=0;j<arr3.length;j++){
    document.write("Element at index"+j+" is"+arr3[j]+"<br>");
}


var arr4=[];
for(var i=0;i<16;i++){
    arr4[i]=i;
    document.write(arr4[i]);
}

document.write("<br>");

var arr5=[];
for(var i=15;i>0;i--){
    arr5[i]=i;
    document.write(arr5[i]);
}

document.write("<br>");
var arr6=[];
for(var i=0;i<=20;i=i+2){
    arr6[i]=i;
    document.write(arr6[i]);
}

document.write("<br>");
var arr7=[];
for(var i=1;i<=20;i=i+2){
    arr7[i]=i;
    document.write(arr7 [i]);
}

document.write("<br>");
var arr8=[];
for(var i=1;i<=20;i=i+1){
    arr8[i]=i;
    document.write(arr8 [i]+"k");
}


let A = ["cake", "apple pie", "cookie", "chips", "patties"];

let userInput = prompt("Enter item to search");

let found = false;

for (let i = 0; i < A.length; i++) {
    if (A[i] === userInput) {
        found = true;
        break;
    }
}

if (found) {
    document.write(userInput + " is available in the list");
} else {
    document.write(userInput + " is NOT available in the list");
}


var Arr = [24,53,78,91,12];
var largestNumber = Arr[0];
for (var i = 0; i > Arr.length; i++) {
  if (largestNumber<Arr[i]) {
    largestNumber=Arr[i]
  }
}
document.write("the largest number is " + largestNumber);


for(var i=5;i<100;i=i+5){
    document.write(i+",");
}