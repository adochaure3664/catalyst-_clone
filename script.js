// script.js
// --- Menu Toggle Functionality ---
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    const menuToggle = document.querySelector('.menu-toggle');

    navLinks.classList.toggle('active'); // Toggles display of nav links
    menuToggle.classList.toggle('active'); // Toggles the hamburger icon animation
}



document.addEventListener("DOMContentLoaded", () => {
    // Smooth scroll effect for nav links
    const links = document.querySelectorAll(".nav-links a, .hero-button, footer a");

    links.forEach(link => {
        link.addEventListener("click", (e) => {
            if (link.hash !== "") {
                e.preventDefault();
                const target = document.querySelector(link.hash);

                if (target) {
                    gsap.to(window, {
                        duration: 1.2,
                        scrollTo: {
                            y: target,
                            offsetY: 70 // adjust if navbar height changes
                        },
                        ease: "power2.inOut"
                    });
                }
            }
        });
    });

    // Animate sections on scroll
    gsap.utils.toArray("section").forEach(section => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reset"
            },
            opacity: 0,
            y: 80,
            duration: 1.2,
            ease: "power3.out"
        });
    });
});

//interactive about
function marqueAnimation(){
    window.addEventListener("wheel",function(dets){
     if(dets.deltaY>0){
        gsap.to("#marque",{
        // Transform:"translateX(-200%)",
        // duration:4,
        // repeat:-1,
        ease:'none'
        })
        gsap.to("#marque img",{
            rotate:100
        })
     }
     else{
         gsap.to("#marque",{
        Transform:"translateX(-0%)",
        repeat:-1,
        duration:4,
        ease:'none'
        })
         gsap.to("#marque img",{
            rotate:0
        })
     }
    })
}

marqueAnimation()

