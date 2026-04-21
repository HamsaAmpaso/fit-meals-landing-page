(()=>{
    const btn = document.querySelector(".darkmode-btn");
    const saved = localStorage.getItem("theme");
     if(saved === "dark"){
            document.body.classList.add("darkmode");
        }

    btn.addEventListener("click", ()=>{
        document.body.classList.toggle("darkmode");
        if(document.body.classList.contains("darkmode")){
            localStorage.setItem("theme", "dark");
        }else{
            localStorage.setItem("theme", "light");
        }
        
    });
})();