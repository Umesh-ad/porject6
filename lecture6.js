for(const inp of document.querySelectorAll(".inp")){
inp.addEventListener("input",()=>{
const output =inp.value;
document.getElementById("output").textContent = output;


});



}




 function clock (){

const time = new Date();    
const minute =String(time.getMinutes()).padStart(2,"0");
const second =String(time.getSeconds()).padStart(2,"0");
document.getElementById("clock").textContent = `
${time.getHours()}:${minute}:${second}`;

}
clock();
setInterval( clock,1000);
document.write(d.toISOString())