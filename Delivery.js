const deliveryPersons = {
    david: { name: "David", password: "1234" },
    abebe: { name: "Abebe", password: "1234" },
    hana: { name: "Hana", password: "1234" },
    meron: { name: "Meron", password: "1234" },
    samuel: { name: "Samuel", password: "1234" }
  };
  
  function unlockDashboard() {
    const user = document.getElementById("driverUser").value.trim().toLowerCase();
    const pass = document.getElementById("driverPass").value;
    const person = deliveryPersons[user];
  
    if (person && person.password === pass) {
      document.getElementById("driver-login-gate").style.display = "none";
  
      const welcome = document.getElementById("delivery-welcome-name");
      if (welcome) welcome.textContent = person.name;
  
      const profileName = document.getElementById("delivery-profile-name");
      if (profileName) profileName.textContent = person.name;
  
      const avatar = document.querySelector(".avatar");
      if (avatar) avatar.textContent = person.name.charAt(0).toUpperCase();
  
      sessionStorage.setItem("freshGulitDeliveryPerson", person.name);
    } else {
      document.getElementById("loginError").textContent = "Invalid Driver ID or Password!";
    }
  }
  
  window.unlockDashboard = unlockDashboard;
  
  const savedPerson = sessionStorage.getItem("freshGulitDeliveryPerson");
  if (savedPerson) {
    const gate = document.getElementById("driver-login-gate");
    if (gate) gate.style.display = "none";
  
    const welcome = document.getElementById("delivery-welcome-name");
    if (welcome) welcome.textContent = savedPerson;
  
    const profileName = document.getElementById("delivery-profile-name");
    if (profileName) profileName.textContent = savedPerson;
  
    const avatar = document.querySelector(".avatar");
    if (avatar) avatar.textContent = savedPerson.charAt(0).toUpperCase();
  }

