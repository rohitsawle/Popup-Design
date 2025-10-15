let popup = document.getElementById("popup");

function openPopup(){
    popup.classList.add("open-popup");
    setTimeout(closePopup, 3000); // closes after 3 seconds
}

function closePopup(){
    popup.classList.remove("open-popup");
}