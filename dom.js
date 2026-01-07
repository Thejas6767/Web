var value = document.children[0].children[1].children[0],children;

console.log(value);
console.log(value.innerHTML);
value.innerText = "Hello World from DOM";

value.innerHTML = "<b style='color:blue'>Hello World from DOM using innerHTML</b>";

var b = document.getElementsByClassName("heading");
console.log(b);

for(let i = 0; i<b.length;i++){
console.log(b[i].innerHTML);
b[i].innerHTML="<p style='background-color:red'>Thunder</p>"
}

var abc= document.getElementsByTagName("a");
console.log(abc);

for(let i = 0; i<abc.length;i++){
if(i==0 ||i==2){
    abc[i].innerHTML="<span style='color:green'>Thej</span>"
}


}
var ac= document.getElementsByTagName("div");
console.log(ac);

for(let i = 0; i<ac.length;i++){
if(i==0 || i==3){
    ac[i].innerHTML="<span style='color:green'>Thej</span>"
}
}