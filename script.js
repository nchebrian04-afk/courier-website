/* script.js - interactive bits: calculator, tracking demo, smooth nav */
document.addEventListener('DOMContentLoaded',function(){
  // smooth nav
  document.querySelectorAll('a[data-scroll]').forEach(a=>{
    a.addEventListener('click',e=>{
      e.preventDefault();
      const id=a.getAttribute('href');
      document.querySelector(id).scrollIntoView({behavior:'smooth',block:'start'});
    })
  });

  // cost calculator
  const calcForm = document.getElementById('calc-form');
  if(calcForm){
    calcForm.addEventListener('submit',function(e){
      e.preventDefault();
      const weight=+document.getElementById('w').value||0;
      const dist=+document.getElementById('d').value||0;
      const speed=document.getElementById('speed').value;
      let cost = 0;
      // base + per kg + per km + speed multiplier
      cost += 3; // base
      cost += weight * 1.2;
      cost += dist * 0.5;
      if(speed==='express') cost *= 1.6;
      if(speed==='same') cost *= 2.4;
      document.getElementById('calc-result').innerText = '$' + cost.toFixed(2);
    })
  }

  // tracking demo
  const trackForm = document.getElementById('track-form');
  if(trackForm){
    trackForm.addEventListener('submit',function(e){
      e.preventDefault();
      const tn = document.getElementById('tn').value.trim();
      const out = document.getElementById('track-output');
      if(!tn){ out.innerHTML='<div class="card small">Please enter a tracking number.</div>'; return;}
      // Dummy statuses by hash
      const statuses = [
        {s:'Pickup scheduled',t:'2025-11-14 10:23',loc:'Douala Depot'},
        {s:'Collected',t:'2025-11-14 12:00',loc:'Douala Depot'},
        {s:'In transit',t:'2025-11-15 04:30',loc:'Yaoundé Hub'},
        {s:'Out for delivery',t:'2025-11-15 09:10',loc:'Bamenda'},
        {s:'Delivered',t:'2025-11-15 12:45',loc:'Customer'}
      ];
      let hash = 0; for(let i=0;i<tn.length;i++) hash += tn.charCodeAt(i);
      const upto = (hash % statuses.length) + 1;
      out.innerHTML = '<div class="card"><h3>Tracking: '+tn+'</h3><div class="track-steps">';
      for(let i=0;i<upto;i++){
        out.innerHTML += '<div class="step">'+statuses[i].s+'<br><small class="small">'+statuses[i].t+' — '+statuses[i].loc+'</small></div>';
      }
      out.innerHTML += '</div></div>';
    })
  }

  // booking form (simple client-side confirmation)
  const bookForm = document.getElementById('book-form');
  if(bookForm){
    bookForm.addEventListener('submit',function(e){
      e.preventDefault();
      const name = document.getElementById('bname').value||'Customer';
      const pickup = document.getElementById('bpickup').value||'Pickup address';
      document.getElementById('book-output').innerHTML = '<div class="card"><h3>Thanks, '+name+'!</h3><p class="small">We received your pickup request: <strong>'+pickup+'</strong>. Our agent will contact you to confirm.</p></div>';
      bookForm.reset();
    })
  }

});
