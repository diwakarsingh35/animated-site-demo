document.addEventListener('DOMContentLoaded', () => {
  
});



// Dark mode

document.getElementById('toggle-dark-mode').addEventListener('click', function () {
    document.body.classList.toggle('dark-mode');
});



// scroll top to btn

const scrollToTopBtn = document.getElementById("scrollToTopBtn");
window.onscroll = function() {
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        scrollToTopBtn.style.display = "block";
    } else {
        scrollToTopBtn.style.display = "none";
    }
};
scrollToTopBtn.onclick = function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Pre-Reload page counter running

// window.addEventListener("load", function() {
//     const preloader = document.getElementById("preloader");
//     const counter = document.getElementById("counter");
//     let count = 0;

//     const interval = setInterval(function() {
//         count++;
//         counter.textContent = count + "%";
//         if (count === 100) {
//             clearInterval(interval);
//             preloader.style.display = "none"; // Hide the preloader
            
//             // Add a slight delay before initializing AOS
//             AOS.init({
//                 anchorPlacement: 'top-bottom', // Change anchor placement as needed
//                 duration: 1000, // Animation duration in milliseconds
//             }); // Adjust delay as needed
//         }
//     }, 30); // Adjust the interval speed as needed
// });


window.addEventListener("load", function() {
    const preloader = document.getElementById("preloader");
    const counter = document.getElementById("counter");
    const progressBar = document.getElementById("progress-bar");
    let count = 0;

    const interval = setInterval(function() {
        count += 2; 
        if (count > 100) count = 100; 
        counter.textContent = count + "%";
        progressBar.style.width = count + "%"; 
        
        if (count === 100) {
            clearInterval(interval);
            preloader.style.display = "none"; 

            AOS.init({
                anchorPlacement: 'top-bottom', 
                duration: 1000, 
            });
        }
    }, 105); 
});



// mouse movement 

let scrollIndicator = document.getElementById('scroll-indicator');
let mouseX = 0, mouseY = 0;
let indicatorX = 0, indicatorY = 0;
document.addEventListener('mousemove', function (event) {
    mouseX = event.clientX - 25; 
    mouseY = event.clientY - 25;
});
function animate() {
    indicatorX += (mouseX - indicatorX) * 0.3;
    indicatorY += (mouseY - indicatorY) * 0.3;
    scrollIndicator.style.transform = `translate(${indicatorX}px, ${indicatorY}px)`;
    requestAnimationFrame(animate);
}
animate();


// custom alert click button

document.getElementById('btn').addEventListener('click', function() {
    document.getElementById('custom-alert').style.display = 'block';
    document.getElementById('alert-text').textContent = 'This is a custom alert!'; // Customize the message here
});
document.getElementById('close-alert').addEventListener('click', function() {
    document.getElementById('custom-alert').style.display = 'none';
});










