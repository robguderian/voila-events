document.querySelector('.et_pb_contact_form').addEventListener('submit', (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();

    const form = event.currentTarget;
    const french = document.documentElement.lang.startsWith('fr');
    const subject = french ? 'Demande de renseignements' : 'Event inquiry';
    const fields = Array.from(form.querySelectorAll('input, select, textarea'))
        .filter((field) => field.value.trim())
        .map((field) => {
            const label = field.labels?.[0]?.textContent.trim() || field.placeholder;
            return label + ': ' + field.value.trim();
        });
    const body = fields.join('\r\n\r\n');
    window.location.href = form.action + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);
}, true);
