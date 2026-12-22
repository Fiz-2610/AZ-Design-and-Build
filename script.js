document.getElementById('enquiry').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `Name: ${f.get('n')}\nPhone: ${f.get('p')}\nService: ${f.get('s')}\n\n${f.get('d')}`;
  location.href = `mailto:azdb.zakir@gmail.com?subject=${encodeURIComponent('Enquiry: ' + f.get('s'))}&body=${encodeURIComponent(body)}`;
});
