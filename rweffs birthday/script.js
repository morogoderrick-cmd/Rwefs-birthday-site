// Balloons
function createBalloon() {
  const balloon = document.createElement('div');
  balloon.classList.add('balloon');
  balloon.style.left = Math.random() * 100 + 'vw';
  balloon.style.animationDuration = (10 + Math.random() * 12) + 's';
  balloon.style.animationDelay = Math.random() * 6 + 's';
  document.querySelector('.balloons').appendChild(balloon);
  setTimeout(() => balloon.remove(), 18000);
}

setInterval(createBalloon, 700);

// Messages
const birthdayMessages = [
  "Hey Rweff, my favorite person in the whole world! 🎀 21 looks insanely good on you, ml — you're glowing brighter than ever. Happy Birthday, queen! 💖",
  "You're not just getting older, you're leveling up in the most beautiful way. This year is gonna be full of magic, laughter, soft moments, and all your dreams coming true. Keep shining, babe 🌸✨",
  "Thank you for being the one who makes my days better just by existing. Your smile, your vibe, your heart — everything about you is perfect. Here's to more adventures and endless love! 🥰",
  "Wishing you surprise <a href='https://www.google.com/maps/search/coffee+shops+near+me/@-0.5143,35.2698,15z' target='_blank' style='color: #ffe66d; text-decoration: underline; font-weight: bold;'>coffee dates</a>, cozy nights, zero stress, big wins, and all the pretty things your heart desires. You deserve the universe and more. Love you loads 💗",
  "One last click... I have something special to ask you... 😊💍"
];

const yesResponse = `
Yes!!! 💥💖 My heart is doing somersaults right now!<br><br>
Rweff, you're my forever favorite — the girl who makes every moment feel like magic. I promise to love you like crazy, laugh with you until our sides hurt, support every dream you chase, hold your hand through everything, and make you feel like the most cherished person every single day. I can't wait to build our beautiful life together.<br><br>
<div id="yesPhoto" style="margin: 30px auto; max-width: 320px; display: none;">
  <img src="rweff.jpg" alt="My beautiful Rweff" class="photo" style="border-radius: 20px; box-shadow: 0 15px 40px rgba(255,105,180,0.5); border: 8px solid #ffe66d;">
  <p style="font-size: 1.2rem; margin-top: 15px; color: #ffe66d;">You said yes... and you look perfect 🥹💖</p>
</div>
You're my wife in my heart already... let's make it real. I love you endlessly 💍❤️
`;

const thinkResponse = "Take your time, my love — all the time you need 🥺🤍<br><br>There's absolutely no pressure here. I just want you to feel completely safe, respected, and free to listen to what your heart truly wants. Whatever you're thinking or feeling, I'm right here — no judgment, no rush, just love and patience. You're safe with me, always, and I'll keep showing up for you exactly how you need. You're my everything, no matter what 🌸";

const noResponse = "That's totally okay, babe 🤍<br><br>Thank you for being real with me — it means everything. I respect your heart 100%, and nothing changes how much I care about you. You're still my favorite person, my safe place, and I'm here loving you as your biggest cheerleader and friend — today and always. We can keep enjoying what we have at your pace. You're loved deeply, just as you are 💕";

let currentIndex = 0;
const msgElement = document.getElementById('msg');
const revealBtn = document.getElementById('revealBtn');
const proposalSection = document.getElementById('proposal');
const thankYouSection = document.getElementById('thankYou');

// Reveal messages
revealBtn.addEventListener('click', () => {
  if (currentIndex < birthdayMessages.length) {
    msgElement.innerHTML = birthdayMessages[currentIndex];
    msgElement.classList.add('show');
    currentIndex++;

    if (currentIndex === birthdayMessages.length) {
      revealBtn.style.display = 'none';
      setTimeout(() => {
        proposalSection.classList.remove('hidden');
        launchConfetti(150);
      }, 1800);
    } else {
      revealBtn.textContent = "More Love? 🌸";
    }

    launchConfetti(80);
  }
});

// Show thank you & hide proposal
function showThankYou() {
  proposalSection.classList.add('hidden');
  thankYouSection.classList.remove('hidden');
  launchConfetti(200);
}

// Yes
document.getElementById('yesBtn').addEventListener('click', () => {
  msgElement.innerHTML = yesResponse;
  msgElement.classList.add('show');
  proposalSection.querySelector('.proposal-buttons').style.display = 'none';
  launchConfetti(220);

  setTimeout(() => {
    const yesPhoto = document.getElementById('yesPhoto');
    if (yesPhoto) yesPhoto.style.display = 'block';
  }, 800);

  setTimeout(showThankYou, 3200);
});

// No
document.getElementById('noBtn').addEventListener('click', () => {
  msgElement.innerHTML = noResponse;
  msgElement.classList.add('show');
  proposalSection.querySelector('.proposal-buttons').style.display = 'none';
  launchConfetti(120);
  setTimeout(showThankYou, 3200);
});

// Think
document.getElementById('thinkBtn').addEventListener('click', () => {
  msgElement.innerHTML = thinkResponse;
  msgElement.classList.add('show');
  proposalSection.querySelector('.proposal-buttons').style.display = 'none';
  launchConfetti(120);
  setTimeout(showThankYou, 3200);
});

// Confetti
function launchConfetti(count) {
  for (let i = 0; i < count; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '14px';
    confetti.style.height = '14px';
    confetti.style.background = ['#ff69b4', '#ffe66d', '#a29bfe', '#ff85c0', '#ffffff', '#48dbfb'][Math.floor(Math.random()*6)];
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.top = '-20px';
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '999';
    confetti.style.opacity = Math.random() * 0.7 + 0.3;
    document.body.appendChild(confetti);

    confetti.animate([
      { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
      { transform: `translate(${Math.random()*600 - 300}px, ${window.innerHeight + 200}px) rotate(${Math.random()*1440}deg)`, opacity: 0 }
    ], {
      duration: 3000 + Math.random() * 4000,
      easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)'
    }).onfinish = () => confetti.remove();
  }
}