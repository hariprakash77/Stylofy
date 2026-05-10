function submitOrder() {
  const name = document.getElementById('name').value.trim();
  const address = document.getElementById('address').value.trim();
  const quantity = document.getElementById('quantity').value;
  const size = document.getElementById('size').value;

  if (!name || !address || !quantity || !size) {
    alert('Please fill in all fields.');
    return;
  }

  document.getElementById('backdrop').classList.add('active');
}

function closePopup() {
  document.getElementById('backdrop').classList.remove('active');
  document.getElementById('name').value = '';
  document.getElementById('address').value = '';
  document.getElementById('quantity').value = '';
  document.getElementById('size').value = '';
}