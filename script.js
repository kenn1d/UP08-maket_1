document.addEventListener('DOMContentLoaded', function() {
    // Burger-menu
    document.getElementById('burger').addEventListener('click', function() {
        const navigate = document.getElementById('nav2');
        navigate.style.transition = 'all 1s ease-in-out';
        setTimeout(function() {
            if (navigate.style.height != '54px') {
                navigate.style.height = '54px';
                setTimeout(function() {
                    navigate.style.opacity = 1;
                }, 1000);
            }
            else {
                navigate.style.opacity = 0;
                navigate.style.height = '0px';
            }
        }, 100);
    });

    // Modal buttons and windows
    const modal1_btn = document.querySelectorAll('#zayavka');
    modal1_btn.forEach(button => {
        button.addEventListener('click', function() {
            document.querySelector('body').style.maxHeight = '100vh';
            document.querySelector('body').style.overflow = 'hidden';
            const modal1 = document.querySelector('.modal_1');
            modal1.style.display = 'block';
        });
    });
    const modal2_btn = document.querySelectorAll('#getPrice');
    modal2_btn.forEach(button => {
        button.addEventListener('click', function() {
            document.querySelector('body').style.maxHeight = '100vh';
            document.querySelector('body').style.overflow = 'hidden';
            const modal2 = document.querySelector('.modal_2');
            modal2.style.display = 'block';
        });
    });
    const modal3_btn = document.querySelectorAll('#podpiska');
    modal3_btn.forEach(button => {
        button.addEventListener('click', function() {
            document.querySelector('body').style.maxHeight = '100vh';
            document.querySelector('body').style.overflow = 'hidden';
            const modal3 = document.querySelector('.modal_3');
            modal3.style.display = 'block';
        });
    });

    document.querySelectorAll('#buttonModal').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelector('body').style.maxHeight = 'unset';
            document.querySelector('body').style.overflow = 'unset';
            document.querySelector('.modal_1').style.display = 'none';
            document.querySelector('.modal_2').style.display = 'none';
            document.querySelector('.modal_3').style.display = 'none';
        });
    });

    window.addEventListener('click', function(event) {
        if(event.target.classList.contains('modal_1') || event.target.classList.contains('modal_2') || event.target.classList.contains('modal_3')) {
            document.querySelector('body').style.maxHeight = 'unset';
            document.querySelector('body').style.overflow = 'unset';
            event.target.style.display = 'none';
        }
    })

    // Test-drive button
    document.getElementById('testDrive').addEventListener('click', function(event) {
        button = this.querySelector('button');
        if (button) {
            button.remove();
        }
        this.innerHTML = '<button class="btn" type="submit" style="cursor: default; background: none; border: solid 1px red" disabled>Отправлено</button>'; 
    });

    // Slider
    const slider = document.querySelector('.images');
    let visualimg = 0;
    let transformPx = 0;
    let Pause = false;
    const ImgCount = slider.children.length;
    document.getElementById('left').addEventListener('click', returnSlide);
    document.getElementById('right').addEventListener('click', nextSlide);

    function returnSlide() {
        Pause = true;
        visualimg--;
        if (visualimg <= 0) {
            visualimg = 0;
            transformPx = 0;
            slider.style.transform = `translateX(0px)`;
            setTimeout(function() {
                Pause = false;
            }, 3000);
        }
        else {
            transformPx += slider.children[0].scrollWidth;
            slider.style.transform = `translateX(${transformPx}px)`;
            setTimeout(function() {
                Pause = false;
            }, 3000);
        }
    }

    function nextSlide() {
        if (visualimg >= 5) {
            visualimg = 0;
            transformPx = 0;
            slider.style.transform = `translateX(0px)`;
            Pause = true;
            setTimeout(function() {
                Pause = false;
            }, 3000);
        }
        else {
            visualimg++;
            transformPx -= slider.children[0].scrollWidth;;
            slider.style.transform = `translateX(${transformPx}px)`;
        }
    }

    setInterval(function() {
        if (Pause) return;
        else nextSlide();
    }, 2000);
});