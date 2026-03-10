let btn = document.querySelector('.reset-btn');

btn.addEventListener('click',resetGame);

function resetGame(){
    console.log('reset called')
    location.reload();
    popUpContainer.classList.remove('scaleUp')
}