(function(){
  const wizard = document.getElementById('deregWizard');
  if(wizard){
    const panes = wizard.querySelectorAll('.wizard-pane');
    const steps = wizard.querySelectorAll('.progress-step');
    let idx = 0;

    function showStep(i){
      panes.forEach(function(p,n){ p.classList.toggle('active', n===i); });
      steps.forEach(function(s,n){ s.classList.toggle('active', n===i); });
      const back = document.getElementById('wizardBack');
      const next = document.getElementById('wizardNext');
      const submit = document.getElementById('wizardSubmit');
      if(back) back.style.display = i===0 ? 'none' : 'inline-block';
      if(next) next.style.display = i===panes.length-1 ? 'none' : 'inline-block';
      if(submit) submit.style.display = i===panes.length-1 ? 'inline-block' : 'none';
      if(i===panes.length-1){ updateReview(); }
    }

    function field(id){
      const el = document.getElementById(id);
      return el ? el.value.trim() : '';
    }

    function validatePane(i){
      let valid = true;
      panes[i].querySelectorAll('[required]').forEach(function(el){
        const isCheckbox = el.type === 'checkbox';
        const isMissing = isCheckbox ? !el.checked : !el.value.trim();
        if(isMissing){
          el.classList.add('is-invalid');
          valid = false;
        } else {
          el.classList.remove('is-invalid');
        }
      });
      return valid;
    }

    function updateReview(){
      const map = {
        reviewPlate: field('plateNumber') || 'Not provided',
        reviewVin: field('vinNumber') || 'Not provided',
        reviewRegCode: field('registrationCode') || 'Not provided',
        reviewPlateCode1: field('plateCode1') || 'Not provided',
        reviewPlateCode2: field('plateCode2') || 'Not provided',
        reviewFirst: field('firstName') || 'Not provided',
        reviewLast: field('lastName') || 'Not provided',
        reviewEmail: field('emailAddress') || 'Not provided',
        reviewPhone: field('phoneNumber') || 'Not provided',
        reviewAddress: field('addressOptional') || 'Not provided'
      };
      Object.keys(map).forEach(function(id){
        const node = document.getElementById(id);
        if(node){ node.textContent = map[id]; }
      });
    }

    const nextBtn = document.getElementById('wizardNext');
    const backBtn = document.getElementById('wizardBack');
    const submitBtn = document.getElementById('wizardSubmit');

    if(nextBtn){
      nextBtn.addEventListener('click', function(){
        if(!validatePane(idx)) return;
        if(idx < panes.length-1){ idx += 1; showStep(idx); }
      });
    }

    if(backBtn){
      backBtn.addEventListener('click', function(){
        if(idx > 0){ idx -= 1; showStep(idx); }
      });
    }

    if(submitBtn){
      submitBtn.addEventListener('click', function(){
        alert('Thank you. Your vehicle deregistration request has been prepared successfully.');
      });
    }

    wizard.querySelectorAll('input, textarea').forEach(function(el){
      el.addEventListener('input', function(){ el.classList.remove('is-invalid'); });
      el.addEventListener('change', function(){ el.classList.remove('is-invalid'); });
    });

    showStep(idx);
  }

  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      let valid = true;
      contactForm.querySelectorAll('[required]').forEach(function(el){
        const isCheckbox = el.type === 'checkbox';
        const isMissing = isCheckbox ? !el.checked : !el.value.trim();
        if(isMissing){
          el.classList.add('is-invalid');
          valid = false;
        } else {
          el.classList.remove('is-invalid');
        }
      });
      if(valid){
        alert('Thank you. Your message has been prepared successfully.');
        contactForm.reset();
      }
    });
  }

})();
