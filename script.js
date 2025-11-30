addEventListener("mousemove", (e)=>{
    console.log(e.clientX,e.clientY);
    
    document.body.style.setProperty("--rx",e.clientX + 'px')
    document.body.style.setProperty("--ry",e.clientY + 'px')
})