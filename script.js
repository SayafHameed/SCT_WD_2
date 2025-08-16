
    let startTime, updatedTime, difference, tInterval;
    let running = false;
    let laps = 0;

    function startStopwatch() {
      if (!running) {
        startTime = new Date().getTime() - (difference || 0);
        tInterval = setInterval(updateDisplay, 10); // update every 10ms
        running = true;
      }
    }

    function stopStopwatch() {
      if (running) {
        clearInterval(tInterval);
        running = false;
      }
    }

    function resetStopwatch() {
      clearInterval(tInterval);
      running = false;
      difference = 0;
      document.getElementById("display").innerHTML = "00:00:00:000";
      document.getElementById("laps").innerHTML = "";
      laps = 0;
    }

    function updateDisplay() {
      updatedTime = new Date().getTime();
      difference = updatedTime - startTime;

      let hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      let minutes = Math.floor((difference / (1000 * 60)) % 60);
      let seconds = Math.floor((difference / 1000) % 60);
      let milliseconds = Math.floor((difference % 1000));

      hours = (hours < 10) ? "0" + hours : hours;
      minutes = (minutes < 10) ? "0" + minutes : minutes;
      seconds = (seconds < 10) ? "0" + seconds : seconds;
      milliseconds = milliseconds.toString().padStart(3, "0");

      document.getElementById("display").innerHTML = 
        hours + ":" + minutes + ":" + seconds + ":" + milliseconds;
    }

    function lapTime() {
      if (running) {
        laps++;
        let lapItem = document.createElement("li");
        lapItem.innerText = "Lap " + laps + "     :  " + document.getElementById("display").innerHTML;
        document.getElementById("laps").appendChild(lapItem);
      }
    }
  