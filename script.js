document.addEventListener("DOMContentLoaded", function () {

  /* ================= MOBILE MENU ================= */

  const menu = document.querySelector(".menu-toggle");
  const navbar = document.querySelector(".navbar");

  if(menu && navbar){

    menu.addEventListener("click", ()=>{
      navbar.classList.toggle("active");
    });

    // اغلاق القائمة بعد الضغط على لينك
    document.querySelectorAll(".navbar a").forEach(link=>{
      link.addEventListener("click",()=>{
        navbar.classList.remove("active");
      });
    });

    // اغلاق القائمة لو ضغط براها
    document.addEventListener("click",(e)=>{
      if(!navbar.contains(e.target) && !menu.contains(e.target)){
        navbar.classList.remove("active");
      }
    });

  }


  /* ================= NAVBAR SCROLL EFFECT ================= */

  const header = document.querySelector(".header");

  window.addEventListener("scroll",()=>{

    if(window.scrollY > 50){
      header.style.background="#a78321";
      header.style.boxShadow="0 6px 20px rgba(0,0,0,0.15)";
    }else{
      header.style.background="#bd9e38";
      header.style.boxShadow="none";
    }

  });


  /* ================= HERO BUTTON ================= */

  const heroBtn = document.querySelector(".btn");

  if(heroBtn){
    heroBtn.addEventListener("click", ()=>{
      window.open(
        "https://wa.me/201507264046?text=مرحباً، أريد حجز حصة تجريبية",
        "_blank"
      );
    });
  }


  /* ================= FAQ ================= */

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {

    const answer = item.querySelector(".answer");

    item.addEventListener("click", ()=>{

      if(answer.style.display === "block"){
        answer.style.display = "none";
      }else{
        answer.style.display = "block";
      }

    });

  });


  /* ================= SCROLL ANIMATION ================= */

  const faders = document.querySelectorAll(".fade");

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if(entry.isIntersecting){
        entry.target.classList.add("show");
      }

    });

  },{threshold:0.2});

  faders.forEach(el => observer.observe(el));


  /* ================= CERTIFICATES SLIDER ================= */

  const track = document.querySelector(".certificates-track");
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");

  if(track && prev && next){

    const gap = 15;

    next.addEventListener("click", ()=>{

      const img = track.querySelector("img");

      if(img){

        const width = img.offsetWidth + gap;

        track.scrollBy({
          left: width,
          behavior:"smooth"
        });

      }

    });


    prev.addEventListener("click", ()=>{

      const img = track.querySelector("img");

      if(img){

        const width = img.offsetWidth + gap;

        track.scrollBy({
          left: -width,
          behavior:"smooth"
        });

      }

    });

  }


  /* ================= LIGHTBOX ================= */

  const lightbox = document.querySelector(".lightbox");
  const lightImg = document.getElementById("lightbox-img");
  const certImages = document.querySelectorAll(".certificate");

  if(lightbox && lightImg){

    certImages.forEach(img=>{

      img.addEventListener("click", ()=>{

        lightbox.style.display="flex";
        lightImg.src = img.src;

      });

    });

    lightbox.addEventListener("click", ()=>{
      lightbox.style.display="none";
    });

  }


  /* ================= CONTACT FORM ================= */

  const contactForm = document.querySelector(".contact form");

  if(contactForm){

    contactForm.addEventListener("submit", (e)=>{

      e.preventDefault();

      const nameInput = contactForm.querySelector('input[placeholder="الاسم"]');
      const phoneInput = contactForm.querySelector('input[placeholder="رقم الواتساب"]');

      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();

      if(name === "" || phone === ""){

        alert("يرجى ملء جميع الحقول");
        return;

      }

      const message =
      `مرحباً، أريد حجز حصة تجريبية.%0A%0Aالاسم: ${name}%0Aرقم الواتساب: ${phone}`;

      const url =
      `https://wa.me/201507264046?text=${message}`;

      window.open(url,"_blank");

    });

  }


  /* ================= WHATSAPP FLOAT BUTTON ================= */

  const whatsappBtns = document.querySelectorAll(".whatsapp");

  whatsappBtns.forEach(btn=>{

    btn.addEventListener("click", ()=>{

      window.open(
        "https://wa.me/201507264046",
        "_blank"
      );

    });

  });


  /* ================= TESTIMONIALS SLIDER ================= */

  const slides = document.querySelectorAll(".slide");
  const nextBtn = document.querySelector(".next-btn");
  const prevBtn = document.querySelector(".prev-btn");
  const wrapper = document.querySelector(".carousel-wrapper");

  if(slides.length && nextBtn && prevBtn){

    let current = 0;

    function showSlide(index){

      slides[current].classList.remove("active");

      current = (index + slides.length) % slides.length;

      slides[current].classList.add("active");

    }

    nextBtn.addEventListener("click", ()=>showSlide(current+1));
    prevBtn.addEventListener("click", ()=>showSlide(current-1));

    let slideInterval = setInterval(()=>{
      showSlide(current+1);
    },4000);

    if(wrapper){

      wrapper.addEventListener("mouseenter", ()=>{
        clearInterval(slideInterval);
      });

      wrapper.addEventListener("mouseleave", ()=>{

        slideInterval = setInterval(()=>{
          showSlide(current+1);
        },4000);

      });

    }

  }


  /* ================= SMOOTH SCROLL ================= */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

      e.preventDefault();

      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth"
      });

    });

  });

});
//////////////////////////////
const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');
const wrapper = document.querySelector('.carousel-wrapper');
let current = 0;

function showSlide(index) {
    slides[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
}

nextBtn.addEventListener('click', () => showSlide(current + 1));
prevBtn.addEventListener('click', () => showSlide(current - 1));

// تشغيل تلقائي
let slideInterval = setInterval(() => showSlide(current + 1), 4000);

// إيقاف عند مرور الماوس
wrapper.addEventListener('mouseenter', () => clearInterval(slideInterval));
wrapper.addEventListener('mouseleave', () => {
    slideInterval = setInterval(() => showSlide(current + 1), 4000);
});