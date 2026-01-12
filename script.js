// // Scroll reveal
// const cards = document.querySelectorAll(".card,.project-card");
// const obs = new IntersectionObserver(entries=>{
//   entries.forEach(e=>{
//     if(e.isIntersecting){
//       e.target.style.opacity=1;
//       e.target.style.transform="translateY(0)";
//       e.target.style.transition="0.8s ease";
//     }
//   })
// },{threshold:0.15});


// const reveals = document.querySelectorAll(".card,.project-card, section h2, section p");

// reveals.forEach(el=>{
//   el.style.opacity=0;
//   el.style.transform="translateY(40px)";
//   obs.observe(el);
// });


// Modal
const modal = document.getElementById("modal");
const body = document.getElementById("modal-body");

function openCase(project){
  modal.style.display = "flex";

  if(project === "envy"){
    body.innerHTML = `
      <h2>EnvyNav — Eco Lifestyle App</h2>

      <div class="case-hero">
        <img src="img/projects/envynav-detail.png" alt="EnvyNav UI">
      </div>

      <div class="case-section">
        <h3>Problem</h3>
        <p>Many people want to live more sustainably, but lack simple tools to track and maintain eco-friendly habits.</p>
      </div>

      <div class="case-section">
        <h3>Process</h3>
        <p>I conducted basic user research, defined user flows, created wireframes, and designed the high-fidelity UI in Figma.</p>
      </div>

      <div class="case-section">
        <h3>Solution</h3>
        <p>A mobile app that helps users track daily eco-friendly activities, set goals, and build sustainable habits.</p>
      </div>

      <div class="case-section">
        <h3>Outcome</h3>
        <p>A clean, modern, and user-friendly mobile application design focused on clarity and usability.</p>
      </div>
    `;
  }

  if(project === "loop"){
    body.innerHTML = `
      <h2>Loop — Live Streaming App</h2>

      <div class="case-hero">
        <img src="img/projects/loop-detail.png" alt="Loop UI">
      </div>

      <div class="case-section">
        <h3>Problem</h3>
        <p>Many live streaming apps feel complex and overwhelming for new users.</p>
      </div>

      <div class="case-section">
        <h3>Process</h3>
        <p>I designed user flows, simplified navigation structure, and created a modern UI concept.</p>
      </div>

      <div class="case-section">
        <h3>Solution</h3>
        <p>A simplified and intuitive live streaming experience focused on content and interaction.</p>
      </div>

      <div class="case-section">
        <h3>Outcome</h3>
        <p>A modern, clean, and easy-to-use streaming application interface.</p>
      </div>
    `;
  }

  if(project === "pos"){
    body.innerHTML = `
      <h2>Cashier App — POS System</h2>

      <div class="case-hero">
        <img src="img/projects/cashier-detail.png" alt="Cashier POS UI">
      </div>

      <div class="case-section">
        <h3>Problem</h3>
        <p>Café and restaurant operations need fast, clear, and error-free transaction flows.</p>
      </div>

      <div class="case-section">
        <h3>Process</h3>
        <p>I designed system flow, dashboard structure, and UI focused on efficiency and clarity.</p>
      </div>

      <div class="case-section">
        <h3>Solution</h3>
        <p>A POS system interface with optimized workflows and clean dashboard layout.</p>
      </div>

      <div class="case-section">
        <h3>Outcome</h3>
        <p>An efficient, operation-ready POS interface suitable for daily business use.</p>
      </div>
    `;
  }
}


function closeModal(){
  modal.style.display="none";
}

let lastScroll = 0;
const nav = document.querySelector("nav");

window.addEventListener("scroll", ()=>{
  const current = window.scrollY;
  if(current > lastScroll && current > 100){
    nav.style.transform = "translateY(-100%)";
  }else{
    nav.style.transform = "translateY(0)";
  }
  lastScroll = current;
});

const heroImg = document.querySelector(".hero-img img");

window.addEventListener("scroll", ()=>{
  const sc = window.scrollY;
  if(heroImg){
    heroImg.style.transform = `translateY(${sc * 0.1}px)`;
  }
});

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("active");
    }
  });
},{ threshold: 0.1 });

reveals.forEach(el => {
  revealObserver.observe(el);

  // Safety: kalau sudah kelihatan pas load
  if(el.getBoundingClientRect().top < window.innerHeight){
    el.classList.add("active");
  }
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", ()=>{
  let current = "";

  sections.forEach(sec=>{
    const sectionTop = sec.offsetTop - 150;
    if(scrollY >= sectionTop){
      current = sec.getAttribute("id");
    }
  });

  navLinks.forEach(a=>{
    a.classList.remove("active");
    if(a.getAttribute("href") === "#" + current){
      a.classList.add("active");
    }
  });
});

// Magnetic Button Effect
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("mousemove", e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0,0)";
  });
});

// 3D Tilt Effect for Project Cards
const cards3d = document.querySelectorAll(".case-card");

cards3d.forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -(y - centerY) / 18;
    const rotateY = (x - centerX) / 18;

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.03)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      scale(1)
    `;
  });
});

cards3d.forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    card.style.setProperty("--x", x + "%");
    card.style.setProperty("--y", y + "%");
  });
});

// Cinematic Page Transition for Anchor Navigation
const transition = document.getElementById("page-transition");
const navAnchors = document.querySelectorAll('a[href^="#"]');

navAnchors.forEach(link => {
  link.addEventListener("click", e => {
    const targetId = link.getAttribute("href");
    if(targetId.length > 1){
      const targetEl = document.querySelector(targetId);
      if(!targetEl) return;

      e.preventDefault();

      // Show transition
      transition.classList.add("active");

      // After transition in
      setTimeout(() => {
        const top = targetEl.offsetTop - 80;
        window.scrollTo({ top, behavior: "auto" });

        // Hide transition
        setTimeout(() => {
          transition.classList.remove("active");
        }, 200);

      }, 450);
    }
  });
});

// ===== CINEMATIC INTRO =====
window.addEventListener("load", () => {
  const intro = document.getElementById("intro");

  // Lock scroll while intro
  document.body.style.overflow = "hidden";

  setTimeout(() => {
    intro.classList.add("hide");

    setTimeout(() => {
      intro.style.display = "none";
      document.body.style.overflow = "auto";
    }, 1200);

  }, 2400); // total intro duration
});






















