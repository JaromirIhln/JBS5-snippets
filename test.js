// Test JavaScript snippets zde
// Zkus napsat bs5- a stiskni Tab

// Například:
// bs5-modal-init
// bs5-tooltip-init
// bs5-form-validation
const myModal = new bootstrap.Modal(document.getElementById('exampleModal'), {
    backdrop: true,
    keyboard: true,
    focus: true
});
const alertList = document.querySelectorAll('.alert');
alertList.forEach(function (alert) {
    new bootstrap.Alert(alert);
});