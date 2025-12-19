const skills = [
    { name: "Adobe Creative Suite", type: "Design & Visualization", price: "Expert" },
    { name: "Unity 3D Engine", type: "Game Dev", price: "Advanced" },
    { name: "Unreal Engine", type: "Game Dev", price: "Intermediate" },
    { name: "Blender & 3ds Max", type: "3D Art", price: "Proficient" },
    { name: "C# & Python", type: "Programming", price: "Strong" },
    { name: "HTML/CSS/JS", type: "Web Dev", price: "Full Stack" },
    { name: "Cyber Security (Snort)", type: "Tech", price: "Intern Exp" },
    { name: "Visual Storytelling", type: "Creative", price: "Published" }
];

const projects = [
    { name: "M3M Foundation XR", stack: "AR App, 360 Tours", desc: "Immersive storytelling tools for brand communication.", price: "View Details" },
    { name: "Military Warzone Game", stack: "Unity, Multiplayer", desc: "Realistic flight dynamics for King's College workshop.", price: "View Details" },
    { name: "VR Interview Simulator", stack: "VR, AI Chatbots", desc: "Speech-to-text, gesture recognition, feedback system.", price: "View Details" },
    { name: "NutriNest Branding", stack: "Brand Identity", desc: "End-to-end visual marketing, menus, logos.", price: "View Details" },
    { name: "Divine Realms 3D", stack: "Action-Adventure", desc: "Indian mythology inspired game (Hanuman/Shiva).", price: "View Details" },
    { name: "CodeAlpha Security", stack: "Python, Snort", desc: "Packet sniffer and intrusion detection video guide.", price: "View Details" },
    { name: "The Lost Ring", stack: "WebXR, AR/VR", desc: "Accessible browser-based immersive experience.", price: "View Details" },
    { name: "3D AR Gym Trainer", stack: "AR, Fitness", desc: "Virtual trainer with macro calculator.", price: "View Details" }
];

let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    loadSkills();
    loadProjects();
    startCountdown();
    if(localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
        document.getElementById('theme-icon').classList.remove('fa-moon');
        document.getElementById('theme-icon').classList.add('fa-sun');
    }
});

function loadSkills() {
    const grid = document.getElementById('skills-grid');
    skills.forEach(item => {
        grid.innerHTML += `
            <div class="card">
                <div><h3>${item.name}</h3><span class="tech-tag">${item.type}</span><span class="price-tag">${item.price}</span></div>
                <button class="btn-sm" onclick="addToCart('${item.name}')">Add to Cart</button>
            </div>
        `;
    });
}

function loadProjects() {
    const grid = document.getElementById('projects-grid');
    projects.forEach(item => {
        grid.innerHTML += `
            <div class="card">
                <div><h3>${item.name}</h3><span class="tech-tag">${item.stack}</span><p style="font-size:13px; color:#bbb; margin-bottom:10px;">${item.desc}</p></div>
                <button class="btn-sm" style="background:var(--btn-buy); border-color:#a88734" onclick="viewProject('${item.name}')">${item.price}</button>
            </div>
        `;
    });
}

function addToCart(item) {
    if(!cart.includes(item)) {
        cart.push(item);
        document.getElementById('cart-count').innerText = cart.length;
        showToast(`"${item}" Added to Cart`);
    } else { showToast("Item already in cart"); }
}

function showToast(msg) {
    const t = document.getElementById('toast');
    t.innerText = msg; t.className = "show";
    setTimeout(() => t.className = t.className.replace("show", ""), 3000);
}

function hireNow() {
    const number = "918447981683";
    let msg = "Hi Raghav! I'm interested in hiring you based on your SkillKart profile.";
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(msg)}`, '_blank');
}

function downloadResume() {
    const link = document.createElement('a');
    link.href = 'resume.pdf';
    link.download = 'Raghav_Sharma_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Downloading Resume...");
}

function viewProject(name) {
    let url = "https://github.com/Rexhav";
    if(name.includes("NutriNest") || name.includes("M3M")) url = "https://www.linkedin.com/in/raghav-sharma-myprofile/";
    if(name.includes("Comic")) url = "https://issuu.com/rexhav";
    window.open(url, '_blank');
}

function toggleTheme() {
    document.body.classList.toggle('light-mode');
    const icon = document.getElementById('theme-icon');
    if(document.body.classList.contains('light-mode')) {
        icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'light');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'dark');
    }
}

function startCountdown() {
    const el = document.getElementById('countdown');
    let time = 7200;
    setInterval(() => {
        let h = Math.floor(time / 3600).toString().padStart(2, '0');
        let m = Math.floor((time % 3600) / 60).toString().padStart(2, '0');
        let s = (time % 60).toString().padStart(2, '0');
        el.innerText = `Ends in ${h}:${m}:${s}`;
        if(time > 0) time--;
    }, 1000);
}

function openCart() {
    const modal = document.getElementById('cart-modal');
    const list = document.getElementById('cart-items');
    list.innerHTML = cart.length ? '' : '<p>Cart is empty.</p>';
    cart.forEach(c => { list.innerHTML += `<div class="cart-item"><strong>${c}</strong> <span>In Stock</span></div>`; });
    modal.style.display = 'block';
}
function closeCart() { document.getElementById('cart-modal').style.display = 'none'; }
window.onclick = (e) => { if(e.target == document.getElementById('cart-modal')) closeCart(); }