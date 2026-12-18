function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = now.getMinutes();

  // AM / PM decide karo
  const ampm = hours >= 12 ? "PM" : "AM";

  // 24 ghantay ko 12 ghantay mein badlo
  hours = hours % 12;
  if (hours === 0) hours = 12;

  // Ek number ho to aagay 0 lagao, jaise 9 -> 09
  const hh = String(hours).padStart(2, "0");
  const mm = String(minutes).padStart(2, "0");

  document.getElementById("time").textContent = hh + ":" + mm;
  document.getElementById("ampm").textContent = ampm;

  // Date: 18.12.26 walay format mein
  const dd = String(now.getDate()).padStart(2, "0");
  const mo = String(now.getMonth() + 1).padStart(2, "0");
  const yy = String(now.getFullYear()).slice(-2);

  document.getElementById("date").textContent = dd + "." + mo + "." + yy;
}

updateClock();                  // Page khultay hi time dikhao
setInterval(updateClock, 1000); // Har 1 second baad update karo
