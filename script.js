const menu=document.getElementById('menu');const links=document.getElementById('links');const theme=document.getElementById('theme');
menu.addEventListener('click',()=>{links.classList.toggle('open');menu.innerHTML=links.classList.contains('open')?'<i data-lucide="x"></i>':'<i data-lucide="menu"></i>';lucide.createIcons();});
document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
function setTheme(value){document.documentElement.dataset.theme=value;theme.innerHTML=value==='dark'?'<i data-lucide="sun"></i>':'<i data-lucide="moon"></i>';lucide.createIcons();}
setTheme(localStorage.getItem('yk-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
theme.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(next);localStorage.setItem('yk-theme',next);});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('name').value.trim();const email=document.getElementById('email').value.trim();const message=document.getElementById('message').value.trim();const subject=encodeURIComponent('Portfolio contact from '+name);const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);location.href=`mailto:yuvanthi0712@gmail.com?subject=${subject}&body=${body}`;});
lucide.createIcons();
