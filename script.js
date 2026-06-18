function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.getElementById('nav-' + name).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectAmount(btn, val) {
  document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  const cf = document.getElementById('custom-field');
  cf.style.display = val === 'custom' ? 'block' : 'none';
}

function submitContact() {
  const fields = document.getElementById('contact-fields');
  const success = document.getElementById('contact-success');
  
  const name = document.getElementById('contact-name').value;
  const email = document.getElementById('contact-email').value;
  
  if (!name || !email) {
    alert('Please fill in all required fields');
    return;
  }
  
  fields.classList.add('hide');
  success.classList.add('show');
  
  // Reset form
  setTimeout(() => {
    document.getElementById('contact-name').value = '';
    document.getElementById('contact-email').value = '';
    document.getElementById('contact-reason').value = 'Volunteering';
    document.getElementById('contact-message').value = '';
    fields.classList.remove('hide');
    success.classList.remove('show');
  }, 3000);
}

document.addEventListener('DOMContentLoaded', function() {
  const navLogo = document.querySelector('.nav-logo');
  if (navLogo) {
    navLogo.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showPage('home');
      }
    });
  }
});
