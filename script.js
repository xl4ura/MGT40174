const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
mainNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));

document.getElementById('beautyForm').addEventListener('submit',event=>{
  event.preventDefault();
  const style=document.getElementById('style').value;
  const budget=document.getElementById('budget').value;
  const occasion=document.getElementById('occasion').value;
  const styles={natural:'Try a light base, a touch of cream blush, brushed-up brows and a natural lip tint.',glam:'Try a defined eye, a softly sculpted base and a statement lip or shimmer finish.',soft:'Try rosy blush, soft neutral eyeshadow and a pink or peach lip colour.',creative:'Have fun with colourful eyeliner, bright shadow or a bold lip while keeping the rest of the look balanced.'};
  const budgets={low:'Keep it affordable by choosing a few multi-use products and building your routine slowly.',medium:'You could combine everyday staples with one or two products that make the look feel special.',high:'You have room to explore a wider routine, while still choosing products you know you will use.'};
  const occasions={everyday:'For everyday wear, keep the finish comfortable and easy to refresh.',work:'For work or study, choose products that feel comfortable and last through your day.',event:'For a special occasion, you could add a little extra definition or colour.'};
  document.getElementById('recommendation').textContent=styles[style]+' '+budgets[budget]+' '+occasions[occasion];
});

const photoUpload=document.getElementById('photoUpload');
photoUpload.addEventListener('change',()=>{const file=photoUpload.files[0];if(!file)return;if(!file.type.startsWith('image/')){alert('Please choose an image file.');return;}const preview=document.getElementById('photoPreview');preview.src=URL.createObjectURL(file);preview.hidden=false;document.getElementById('photoPlaceholder').hidden=true;});
document.getElementById('makeupMood').addEventListener('change',event=>{document.getElementById('moodMessage').textContent='You selected “'+event.target.value+'”. Use this as inspiration for a look you would like to try.';});
document.getElementById('copyCode').addEventListener('click',async()=>{const message=document.getElementById('copyMessage');try{await navigator.clipboard.writeText('MIRROR10');message.textContent='Code copied!';}catch{message.textContent='Your example discount code is MIRROR10.';}});
document.getElementById('year').textContent=new Date().getFullYear();
