// Floating hearts generator
for (let i = 0; i < 20; i++) {
  let heart = document.createElement("div");
  heart.className = "heart";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (5 + Math.random() * 5) + "s";
  document.body.appendChild(heart);
}

// Fade in on scroll
const faders = document.querySelectorAll(".fade-in");
window.addEventListener("scroll", () => {
  faders.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) el.classList.add("show");
  });
});

// Typewriter effect
function typeWriter(text, elementId, speed=50) {
  let i = 0;
  function typing() {
    if (i < text.length) {
      document.getElementById(elementId).innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}

// Gift open
function openGift() {
  const gift = document.querySelector(".gift");
  gift.classList.add("open");

  document.getElementById("giftText").style.display = "block";
  document.getElementById("giftPhoto").style.display = "block";
}



// Reasons animation
function showReasons() {
  const items = document.querySelectorAll(".reason");
  items.forEach((item, index) => {
    setTimeout(() => item.style.opacity = "1", index * 700);
  });
}
const message = `শুভ জন্মদিন, আমার মহারানী 🎂💖

কোথা থেকে শুরু করবো জানি না। তুমি আমার জীবনে আশার মতো এক বিশাল পাওয়া। বৃষ্টি নামার আগের সেই মিষ্টি হাওয়া যেমন মন ছুঁয়ে যায়, তোমার খোলা চুলে দোলা খাওয়া সেই মুহূর্তগুলোও তেমনই শান্তি দেয়।

তুমি সেই মানুষ, যার কাছে গেলে আমার সবকিছু সুন্দর হয়ে যায়। তোমার চোখের দিকে তাকালে মনে হয় আবার নতুন করে পথ খুঁজে পাই। তবে একটা কথা বলতেই হয়—তোমার চোখের তাকানোটা একটু অদ্ভুত… অদ্ভুত রকম সুন্দর। ওখানে যেন আলাদা এক মায়া কাজ করে।

জানি না কবে তোমাকে আপন করে একেবারে আমার বুকে জড়িয়ে নিতে পারবো। তবে যেদিন পারবো, সেদিন পৃথিবীর সবচেয়ে বড় সুখটা আমার হবে।

আর হ্যাঁ, মহারানী, একটু লাফালাফি কম করবেন 😄 আপনাকে সামলাতে আমার ভীষণ মজা লাগে, কিন্তু আশেপাশের মানুষগুলোর কথাও একটু ভাববেন।

আর একটা কথা…
আপনার চোখ অনেক সুন্দর। কখনো অযথা সেখানে পানি জমতে দেবেন না।

সবশেষে শুধু এটুকু—
তুমি আমার নীরব কষ্টের পর পাওয়া সবচেয়ে মূল্যবান মানুষ, যাকে আমি কোনোদিন হারাতে চাই না। আমাকে কখনো ছেড়ে যেও না। সবাই ট্রিট চায়… আমি না হয় শুধু তোমাকেই চাই ❤️

শুভ জন্মদিন আবারও। আজকের দিনটা তোমার মতোই সুন্দর হোক। 🌸✨`;


function startTyping() {
  typeWriter(message, "msg");
}

function typeWriter(text, elementId) {
  let i = 0;
  const speed = 35;
  const target = document.getElementById(elementId);

  function type() {
    if (i < text.length) {
      target.innerHTML += text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}
