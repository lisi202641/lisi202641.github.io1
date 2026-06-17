// 轮播图功能
var carouselImg = document.querySelector('.carousel-img');
var prev = document.querySelector('.prev');
var next = document.querySelector('.next');
var dots = document.querySelectorAll('.dots span');
var index = 0;
var timer = null;
var imgWidth = document.querySelector('.carousel').offsetWidth;

function switchImg() {
    carouselImg.style.left = -index * imgWidth + 'px';
    for(var i = 0; i < dots.length; i++){
        dots[i].classList.remove('active');
    }
    dots[index].classList.add('active');
}

function nextImg() {
    index++;
    if(index >= dots.length){
        index = 0;
    }
    switchImg();
}

function prevImg() {
    index--;
    if(index < 0){
        index = dots.length - 1;
    }
    switchImg();
}

timer = setInterval(nextImg, 3000);
next.addEventListener('click', nextImg);
prev.addEventListener('click', prevImg);

for(var i = 0; i < dots.length; i++){
    (function(idx){
        dots[idx].addEventListener('click', function(){
            index = idx;
            switchImg();
        });
    })(i);
}

var carousel = document.querySelector('.carousel');
carousel.addEventListener('mouseenter', function(){
    clearInterval(timer);
});
carousel.addEventListener('mouseleave', function(){
    timer = setInterval(nextImg, 3000);
});

// Tab选项卡切换
var tabLi = document.querySelectorAll('.tab-header li');
var tabItem = document.querySelectorAll('.tab-content .tab-item');
for(var i = 0; i < tabLi.length; i++){
    tabLi[i].addEventListener('click', function(){
        for(var j = 0; j < tabLi.length; j++){
            tabLi[j].classList.remove('active');
            tabItem[j].classList.remove('active');
        }
        this.classList.add('active');
        var curIndex = 0;
        for(var k = 0; k < tabLi.length; k++){
            if(tabLi[k] === this){
                curIndex = k;
                break;
            }
        }
        tabItem[curIndex].classList.add('active');
    });
}

// 浮动咨询窗
var consultBtn = document.querySelector('.consult-btn');
var consultBox = document.querySelector('.consult-box');
var closeBox = document.querySelector('.close-box');

consultBtn.addEventListener('click', function(){
    consultBox.style.display = consultBox.style.display === 'block' ? 'none' : 'block';
});
closeBox.addEventListener('click', function(){
    consultBox.style.display = 'none';
});