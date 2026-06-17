var consultBtn = document.querySelector('.consult-btn');
var consultBox = document.querySelector('.consult-box');
var closeBox = document.querySelector('.close-box');

consultBtn.addEventListener('click', function(){
    consultBox.style.display = consultBox.style.display === 'block' ? 'none' : 'block';
});
closeBox.addEventListener('click', function(){
    consultBox.style.display = 'none';
});