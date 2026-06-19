function filterMenu(category){

    let items =
    document.querySelectorAll(".menu-card");

    items.forEach(item => {

        if(category === "all"){
            item.style.display = "block";
        }
        else if(item.classList.contains(category)){
            item.style.display = "block";
        }
        else{
            item.style.display = "none";
        }

    });
}

document
.getElementById("messageBtn")
.addEventListener("click", function(){

    alert(
      "Thank you for contacting Brew Haven!"
    );

});