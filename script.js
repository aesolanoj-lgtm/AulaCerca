const teachers = [
  {id:1,name:"María Fernanda Ruiz",subject:"Matemáticas",emoji:"👩🏽‍🏫",price:7,mode:"Online",location:"Quito, Ecuador",experience:"5 años de experiencia",description:"Te ayudo a entender las matemáticas paso a paso, sin miedo y con ejemplos prácticos.",tags:["Álgebra","Bachillerato","Refuerzo escolar"]},
  {id:2,name:"Andrés Cedeño",subject:"Inglés",emoji:"👨🏻‍🏫",price:6,mode:"Online",location:"Guayaquil, Ecuador",experience:"3 años de experiencia",description:"Clases dinámicas para mejorar tu conversación, gramática y confianza al hablar.",tags:["Conversación","A1–B2","Todos los niveles"]},
  {id:3,name:"Camila Torres",subject:"Física",emoji:"👩🏼‍🔬",price:8,mode:"Presencial",location:"Cuenca, Ecuador",experience:"4 años de experiencia",description:"Conecta la teoría con situaciones reales y prepárate para tus exámenes.",tags:["Mecánica","Colegios","Universidad"]},
  {id:4,name:"Diego Paredes",subject:"Programación",emoji:"👨🏽‍💻",price:10,mode:"Online",location:"Ambato, Ecuador",experience:"6 años de experiencia",description:"Aprende a programar creando proyectos desde cero. Explicaciones claras y prácticas.",tags:["JavaScript","Python","Principiantes"]},
  {id:5,name:"Sofía Herrera",subject:"Química",emoji:"👩🏻‍🔬",price:7,mode:"Online",location:"Loja, Ecuador",experience:"2 años de experiencia",description:"Refuerzo de química general con ejercicios guiados y material de apoyo.",tags:["Química general","Exámenes","Bachillerato"]},
  {id:6,name:"Luis Molina",subject:"Lengua y literatura",emoji:"👨🏽‍🏫",price:5,mode:"Presencial",location:"Guayaquil, Ecuador",experience:"7 años de experiencia",description:"Mejora tu escritura, comprensión lectora y expresión con clases personalizadas.",tags:["Redacción","Lectura","Ortografía"]}
];

const grid = document.getElementById("teacherGrid");
const searchInput = document.getElementById("searchInput");
const subjectFilter = document.getElementById("subjectFilter");
const modeFilter = document.getElementById("modeFilter");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const dialog = document.getElementById("contactDialog");
let selectedTeacher = null;

function renderTeachers() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  const subject = subjectFilter.value;
  const mode = modeFilter.value;
  const filtered = teachers.filter(t => {
    const searchable = [t.name,t.subject,t.description,t.location,...t.tags].join(" ").toLocaleLowerCase("es");
    return searchable.includes(query) && (!subject || t.subject === subject) && (!mode || t.mode === mode);
  });
  grid.innerHTML = filtered.map(t => `
    <article class="teacher-card">
      <div class="teacher-top"><div class="teacher-avatar" aria-hidden="true">${t.emoji}</div><div><div class="teacher-name">${t.name}</div><div class="teacher-subject">${t.subject} · ${t.location}</div></div><span class="verified" title="Perfil de demostración">✦</span></div>
      <p class="teacher-description">${t.description}</p>
      <div class="tags">${t.tags.map(tag=>`<span class="tag">${tag}</span>`).join("")}</div>
      <div class="teacher-bottom"><div><div class="price">$${t.price}<small> / hora</small></div><div class="mode">${t.mode === "Online" ? "◉ En línea" : "⌖ Presencial"} · ${t.experience}</div></div><button class="contact-button" data-contact="${t.id}">Contactar ↗</button></div>
    </article>`).join("");
  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "docente" : "docentes"} disponibles`;
  emptyState.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}
function clearFilters(){searchInput.value="";subjectFilter.value="";modeFilter.value="";renderTeachers();}
[searchInput,subjectFilter,modeFilter].forEach(el=>el.addEventListener(el===searchInput?"input":"change",renderTeachers));
document.getElementById("clearFilters").addEventListener("click",clearFilters);
document.getElementById("emptyClear").addEventListener("click",clearFilters);
grid.addEventListener("click",e=>{
  const button=e.target.closest("[data-contact]");
  if(!button)return;
  selectedTeacher=teachers.find(t=>t.id===Number(button.dataset.contact));
  document.getElementById("dialogTeacher").textContent=selectedTeacher.name;
  document.getElementById("studentMessage").value=`Hola ${selectedTeacher.name}, vi tu perfil en AulaCerca y me interesa recibir clases de ${selectedTeacher.subject}. ¿Podrías contarme sobre tu disponibilidad?`;
  dialog.showModal();
});
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
document.getElementById("contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(!selectedTeacher)return;
  const name=document.getElementById("studentName").value.trim();
  const message=document.getElementById("studentMessage").value.trim();
  const subject=encodeURIComponent(`Consulta de clases de ${selectedTeacher.subject} — AulaCerca`);
  const body=encodeURIComponent(`Hola ${selectedTeacher.name}:\n\n${message}\n\nMi nombre es ${name}.`);
  // Cambia este correo por el correo real de contacto de tu plataforma o de cada docente.
  window.location.href=`mailto:contacto@aulacerca.com?subject=${subject}&body=${body}`;
  dialog.close();
});
document.getElementById("year").textContent=new Date().getFullYear();
const menuToggle=document.getElementById("menuToggle");
menuToggle.addEventListener("click",()=>{
  const nav=document.querySelector(".desktop-nav");
  const open=nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
  menuToggle.textContent=open?"×":"☰";
});
document.querySelectorAll(".desktop-nav a").forEach(a=>a.addEventListener("click",()=>{
  document.querySelector(".desktop-nav").classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
  menuToggle.textContent="☰";
}));
renderTeachers();
