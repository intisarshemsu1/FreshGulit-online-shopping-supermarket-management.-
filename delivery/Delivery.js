<script>
  function unlockDashboard() {
    const user = document.getElementById('driverUser').value.trim().toLowerCase();
    const pass = document.getElementById('driverPass').value;

    if (user === 'david' && pass === '1234') {
      document.getElementById('driver-login-gate').style.display = 'none';
    } else {
      document.getElementById('loginError').innerText = 'Invalid Driver ID or Password!';
    }
  }
</script>
