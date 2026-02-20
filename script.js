const body = document.querySelector("body"),
      nav = document.querySelector("nav"),
      modeToggle = document.querySelector(".dark-light"),
      searchToggle = document.querySelector(".searchToggle"),
      siderbarOpen = document.querySelector(".siderbarOpen"),
      siderbarClose = document.querySelector(".siderbarClose");

      let getMode = localStorage.getItem("mode");
        if(getMode && getMode === "dark-mode"){
          body.classList.add("dark");
        }

// JavaScript code to toggle Dark and Light Mode
      modeToggle.addEventListener("click" , () =>{
        modeToggle.classList.toggle("active");
        body.classList.toggle("dark");

        // JavaScript Save theme mode

        if(!body.classList.contains("dark")){
          localStorage.setItem("mode" , "light-mode");
        }else{
          localStorage.setItem("mode" , "dark-mode");
        }
      });

// JavaScript code to toggle Search Box
      searchToggle.addEventListener("click" , () =>{
        searchToggle.classList.toggle("active");
      }) ;

// JavaScript Code to SideBar

siderbarOpen.addEventListener("click" , () =>{
  nav.classList.add("active");
});

body.addEventListener("click" , e =>{
  let clickedElm = e.target;

  if(!clickedElm.classList.contains("siderbarOpen") && !clickedElm.classList.contains("menu")){
    nav.classList.remove("active");
  }
});
