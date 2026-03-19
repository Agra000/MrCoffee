const popUpCuy = document.getElementById('elPopUp');
const closeBtnReward = document.getElementById('BackButton');

function alertDownload(){
  popUpCuy.classList.toggle('active');
}

closeBtnReward.addEventListener("click", () => {
  alertDownload();
});