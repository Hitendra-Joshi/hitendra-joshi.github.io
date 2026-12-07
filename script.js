// Small shared interactions for the site.
document.querySelectorAll('.popup-link').forEach(function (link) {
  link.addEventListener('click', function (event) {
    event.preventDefault();
    window.open(link.href, 'linkedin', 'width=900,height=700,noopener');
  });
});

var year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

var contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var contactMethod = document.getElementById('contact-method').value.trim();
    var message = document.getElementById('message').value.trim();
    var status = document.getElementById('form-status');
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var phoneDigits = contactMethod.replace(/\D/g, '');
    var validContact = emailPattern.test(contactMethod) || phoneDigits.length >= 7;

    if (!contactMethod || !message) {
      status.textContent = 'Please add your email or phone number and a message before sending.';
      status.className = 'form-status error';
      return;
    }

    if (!validContact) {
      status.textContent = 'Enter a valid email address or a phone number with at least 7 digits.';
      status.className = 'form-status error';
      return;
    }

    var subject = encodeURIComponent('Website message from ' + contactMethod);
    var body = encodeURIComponent('Contact: ' + contactMethod + '\n\nMessage:\n' + message);
    status.textContent = 'Opening your email app to send the message.';
    status.className = 'form-status';
    window.location.href = 'mailto:hitendra_joshi@hotmail.com?subject=' + subject + '&body=' + body;
  });
}
