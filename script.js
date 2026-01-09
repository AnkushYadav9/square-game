let s1 = document.getElementById("sq1")
s1.addEventListener("mouseenter",function(){
let r =Math.floor(Math.random()*100)   /*we use math.random for random number between 0 to 9  excluded 0 and 9 we multiply it by 100 so we get random number 0 to 99.5 but we use math.floor to remove float values*/
  s1.innerHTML = `<h1>${r}</h1>`   /*we change sq1 value is 1 to random but we cannot write derictly string r to change therfore we have done like this way  AND WE WRITE HEADING H1 ALSO BEACAUSE IF WE DONT WRITE THEN IT GIVE IN NOT H1*/
})
s1.addEventListener("mouseleave",function(){
  s1.innerHTML = `<h1>${1}</h1>`  
})


let s2 = document.getElementById("sq2")
let clr="red";
s2.addEventListener("mouseenter",function(){
if(clr=="red"){
    s2.style.backgroundColor="red";
    clr="blue";
}
  else if(clr=="blue"){
      s2.style.backgroundColor="blue";
      clr="pink";

  }
  else{
      s2.style.backgroundColor="pink";
      clr="red";
  }

})

s2.addEventListener("mouseleave",function(){
  s2.style.backgroundColor="white";
})

/*for random color in box 3*/
let s3 = document.getElementById("sq3")
s3.addEventListener("mouseenter",function(){
  let r1= Math.floor(Math.random()*256)
  let r2= Math.floor(Math.random()*256)
  let r3= Math.floor(Math.random()*256)
  s3.style.backgroundColor=`rgb(${r1},${r2},${r3})`
 

})
s3.addEventListener("mouseleave",function(){
  s3.style.backgroundColor=("white")
})



let s4 = document.getElementById("sq4")
s4.addEventListener("click",function(){

   let r1= Math.floor(Math.random()*256)
  let r2= Math.floor(Math.random()*256)
  let r3= Math.floor(Math.random()*256)

    s1.style.backgroundColor=`rgb(${r1},${r2},${r3})`
    s2.style.backgroundColor=`rgb(${r3},${r1},${r2})`
    s3.style.backgroundColor=`rgb(${r2},${r3},${r1})`


 

})
s3.addEventListener("mouseleave",function(){
      s1.style.backgroundColor=("white")
      s2.style.backgroundColor=("white")
      s3.style.backgroundColor=("white")
})

