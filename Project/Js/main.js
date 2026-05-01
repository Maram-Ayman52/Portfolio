let menu = document.getElementById("menu")
let wrapper = document.getElementById("wrapper")
    
menu.addEventListener("click" , function(e){
    if (document.querySelector(".cartona")) return  // prevent duplicates
    
    let cartona = document.createElement("div")
    let list = document.createElement("div")
    let exitIcon = document.createElement("div")

    exitIcon.innerHTML = `<i class="fa-solid fa-x"></i>`
    exitIcon.id = "exitIcon"
    list.innerHTML = `<ul style="width: 25%; list-style: none; margin:0 auto;">
    <li>Home</li>
    <li>Landing</li>
    <li>Generic</li>
    <li>Elments</li>
    <li><button><a href="index.html">Get Started</a></button></li>
    <li><button class="special"><a href="index.html">Log in</a></button></li>
    </ul>`
    
    document.body.appendChild(cartona)
    cartona.appendChild(list)
    cartona.appendChild(exitIcon)
    cartona.className = "cartona"
    
    wrapper.style.filter = "blur(5px)"
    exitIcon.style.cssText = "position: absolute; top: 20px; right: 30px; font-size: 20px; cursor: pointer; width:30px;"
    cartona.style.cssText = "height: 100vh;position:fixed; top:0; left:0; z-index:102;background-color:#232946ed; width:100%; display:flex; align-items: center;justify-content: center;"
    list.style.cssText = "width:100%;color:white; text-align:center;font-size:17px; font-weight:lighter; "
    exitIcon.addEventListener("click" , function(e){
        cartona.remove()
        wrapper.style.filter = "none"

    })

})




