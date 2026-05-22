 const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    const countdownEl = document.getElementById("countdown");
    const birthdayMessage = document.getElementById("birthdayMessage");
    const birthdaySub = document.getElementById("birthdaySub");

    function getBirthdayDate() {
      const now = new Date();
      let year = now.getFullYear();

      let birthday = new Date(year, 10, 11); // November 11

      // if birthday passed this year, target next year
      if (now > birthday) {
        birthday = new Date(year + 1, 10, 11);
      }

      return birthday;
    }

    function updateCountdown() {

      const now = new Date();
      const currentYearBirthday = new Date(now.getFullYear(), 10, 11);

      // Show Happy Birthday message ONLY on Nov 11
      if (
        now.getDate() === 11 &&
        now.getMonth() === 10
      ) {
        countdownEl.style.display = "none";
        birthdayMessage.style.display = "block";
        birthdaySub.style.display = "block";
        startConfetti();
        return;
      }

      const birthday = getBirthdayDate();
      const diff = birthday - now;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      daysEl.innerHTML = days;
      hoursEl.innerHTML = hours;
      minutesEl.innerHTML = minutes;
      secondsEl.innerHTML = seconds;
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();

    // ===============================
    // Confetti Animation
    // ===============================

    const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let pieces = [];

    function randomColor(){
      const colors = [
        "#ff0a54",
        "#ff477e",
        "#ff7096",
        "#fbb1bd",
        "#7b2cbf",
        "#3a86ff",
        "#ffbe0b"
      ];
      return colors[Math.floor(Math.random() * colors.length)];
    }

    function createConfetti(){
      for(let i=0;i<200;i++){
        pieces.push({
          x:Math.random()*canvas.width,
          y:Math.random()*canvas.height-canvas.height,
          r:Math.random()*6+4,
          d:Math.random()*200,
          color:randomColor(),
          tilt:Math.random()*10-10
        });
      }
    }

    function drawConfetti(){
      ctx.clearRect(0,0,canvas.width,canvas.height);

      pieces.forEach((p,index)=>{
        ctx.beginPath();
        ctx.lineWidth = p.r;
        ctx.strokeStyle = p.color;
        ctx.moveTo(p.x+p.tilt+p.r/2,p.y);
        ctx.lineTo(p.x+p.tilt,p.y+p.tilt+p.r/2);
        ctx.stroke();
      });

      updateConfetti();
    }

    function updateConfetti(){
      pieces.forEach((p,index)=>{
        p.y += Math.cos(p.d)+1+ p.r/2;
        p.x += Math.sin(0.01);

        if(p.y > canvas.height){
          p.y = -20;
        }
      });
    }

    let confettiStarted = false;

    function startConfetti(){
      if(confettiStarted) return;

      confettiStarted = true;
      createConfetti();

      setInterval(drawConfetti,20);
    }

    window.addEventListener("resize",()=>{
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
