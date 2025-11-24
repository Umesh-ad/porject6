document.querySelectorAll("#thumbnails img").forEach(thumb =>{
console.log(thumb);
thumb.addEventListener("click",()=>{
const img = thumb.Src;
console.log (img)
document.getElementById("lightbox").innerHTML = `

<img src= "${img}">`



});




} );