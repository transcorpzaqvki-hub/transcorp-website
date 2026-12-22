// Форма за заявка: съставя имейл до Транскорп (без сървърно съхранение).
(function () {
  var form = document.getElementById('quote-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var lang = document.documentElement.lang === 'en' ? 'en' : 'bg';
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var labels = lang === 'en'
      ? { subject: 'Transport enquiry', from: 'Loading place', to: 'Unloading place', date: 'Loading date', cargo: 'Cargo / pallets / weight', type: 'Transport type', name: 'Name / company', phone: 'Phone', email: 'Email', note: 'Notes' }
      : { subject: 'Заявка за транспорт', from: 'Място на товарене', to: 'Място на разтоварване', date: 'Дата на товарене', cargo: 'Товар / палети / тегло', type: 'Вид транспорт', name: 'Име / фирма', phone: 'Телефон', email: 'Имейл', note: 'Бележки' };
    var lines = [
      labels.from + ': ' + get('from'),
      labels.to + ': ' + get('to'),
      labels.date + ': ' + get('date'),
      labels.cargo + ': ' + get('cargo'),
      labels.type + ': ' + get('type'),
      '',
      labels.name + ': ' + get('name'),
      labels.phone + ': ' + get('phone'),
      labels.email + ': ' + get('email'),
      labels.note + ': ' + get('note'),
    ];
    var subject = labels.subject + ': ' + get('from') + ' → ' + get('to');
    window.location.href = 'mailto:transcorpzaqvki@gmail.com'
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(lines.join('\n'));
  });
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
