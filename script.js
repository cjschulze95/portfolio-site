/* Milestone 3: DOM Interaction */

const toggleButton = document.querySelector('#toggle-wireframe');
const wireframe = document.querySelector('#project-wireframe');

if (toggleButton && wireframe) {
  toggleButton.hidden = false;

toggleButton.addEventListener('click', function () {
  wireframe.hidden = !wireframe.hidden;

                              toggleButton.textContent = wireframe.hidden
  ? 'Show Wireframe'
                                : 'Hide Wireframe';

                              toggleButton.setAttribute(
                                'aria-expanded',
  String(!wireframe.hidden)
  );
});
}

/* Milestone 3: Form Validation */

const form =document.querySelector('#contact-form');

if (form) {
  const status = document.querySelector('#contact-status');

const fields =[
  ['name', 'Please enter your name.'],
  ['email', 'Please enter a valid email address.'],
  ['subject', 'Please enter a subject.'],
  ['message', 'Please enter your message.']
  ];

form.noValidate = true;
  form.querySelector('button[type="submit"]').disabled = false;

    fields.forEach(function ([name, message]) {
        const field = document.querySelector('#contact-' + name);
        const error = document.querySelector('#' + name + '-error');

        error.setAttribute('aria-live', 'polite');

        field.addEventListener('input', function () {
            if (field.value.trim() && field.validity.valid) {
                error.textContent = '';
                field.removeAttribute('aria-invalid');
            }

            status.textContent = '';
        });
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        let firstInvalid = null;
        status.textContent = '';

        fields.forEach(function ([name, message]) {
            const field = document.querySelector('#contact-' + name);
            const error = document.querySelector('#' + name + '-error');

            if (!field.value.trim() || !field.validity.valid) {
                error.textContent = message;
                field.setAttribute('aria-invalid', 'true');

                if (!firstInvalid) {
                    firstInvalid = field;
                }
            } else {
                error.textContent = '';
                field.removeAttribute('aria-invalid');
            }
        });

        if (firstInvalid) {
            firstInvalid.focus();
        } else {
            status.textContent =
                'All fields are valid. Thank you! This demo does not send messages.';
        }
    });
}
