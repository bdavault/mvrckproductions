document.getElementById('contact-form').addEventListener('submit', function (event) {
  event.preventDefault();
  const form = this;
  const status = document.getElementById('form-status');
  const button = form.querySelector('button[type="submit"]');
  const data = new FormData(form);
  const name = [data.get('first'), data.get('last')].filter(Boolean).join(' ');

  button.disabled = true;
  status.textContent = 'Sending...';

  fetch('https://formsubmit.co/ajax/info@mvrckproductions.com', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      _subject: 'Website inquiry from ' + name,
      _template: 'table',
      Name: name,
      email: data.get('email'),
      Phone: data.get('phone') || 'Not provided',
      Message: data.get('message')
    })
  })
    .then(function (response) { return response.json(); })
    .then(function (result) {
      if (result.success === 'true' || result.success === true) {
        form.reset();
        status.textContent = 'Thank you. Your message has been sent, and we will be in touch soon.';
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    })
    .catch(function () {
      status.textContent = 'Sorry, your message could not be sent. Please try again in a moment.';
    })
    .finally(function () {
      button.disabled = false;
    });
});