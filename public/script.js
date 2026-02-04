function updateClock() {
    const now = new Date();
  
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
  
    document.getElementById("clock").innerText = `${hours}:${minutes}`;
  }
  
  function updateDate() {
    const now = new Date();
  
    const dayArry = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const monthArry = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const day = String(now.getDay());
    const date = String(now.getDate());
    const month = String(now.getMonth());
  
    document.getElementById("date").innerText = `${dayArry[day]} ${date} ${monthArry[month]}`;
  }
  


  setInterval(updateClock, 1000);
  setInterval(updateDate, 1000);
  updateClock();
  updateDate();
  

