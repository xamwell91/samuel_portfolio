document.addEventListener('DOMContentLoaded', function () {
    emailjs.init('CXQXbtIZGoX6FCh6J');

    var form = document.getElementById('contactForm');
    var msg = document.getElementById('msgSubmit');
    var button = document.getElementById('form-submit');

    function showMessage(ok, text) {
        msg.className = 'h3 text-center animated ' + (ok ? 'fadeInUp text-success' : 'shake text-danger');
        msg.innerText = text;
    }

    // Bootstrap validator: runs its checks, then fires submit with
    // isDefaultPrevented() === true when the form is invalid.
    $(form).validator().on('submit', function (e) {
        if (e.isDefaultPrevented()) {
            showMessage(false, 'Did you fill in the form properly?');
            return;
        }
        e.preventDefault();

        button.disabled = true;
        button.innerText = 'Sending...';

        emailjs.sendForm('service_kmijikh', 'template_xc7t1wu', form)
            .then(function () {
                showMessage(true, 'Message sent successfully!');
                form.reset();
            }, function (error) {
                console.error('EmailJS error:', error);
                showMessage(false, 'Failed to send the message, please try again.');
            })
            .then(function () {
                button.disabled = false;
                button.innerText = 'Send Message';
            });
    });
});
