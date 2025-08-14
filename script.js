function openCards() {
  var allCards = document.querySelectorAll(".elem button");
  var allPages = document.querySelectorAll(".pages");
  var allCloseBtn = document.querySelectorAll(".pages .close");

  allCards.forEach((elem, idx) => {
    elem.addEventListener("click", () => {
      allPages[idx].style.display = "block";
    });
  });

  allCloseBtn.forEach((elem) => {
    elem.addEventListener("click", () => {
      allPages[elem.id].style.display = "none";
    });
  });
}
openCards();

function todoPage() {
  let currTasks = [];

  if (localStorage.getItem("currTasks")) {
    currTasks = JSON.parse(localStorage.getItem("currTasks"));
  }

  function deleteTasks() {
    let taskDelete = document.querySelectorAll(".task button.delete");

    taskDelete.forEach((elem, idx) => {
      elem.addEventListener("click", () => {
        currTasks.splice(idx, 1);
        localStorage.setItem("currTasks", JSON.stringify(currTasks));
        render();
      });
    });
  }

  function completeTasks() {
    let taskDone = document.querySelectorAll(".task button.complete");
    let taskTexts = document.querySelectorAll(".task h4");
    taskDone.forEach((elem, idx) => {
      elem.addEventListener("click", () => {
        currTasks[idx].completed = !currTasks[idx].completed;
        if (currTasks[idx].completed) {
          let temp = currTasks[idx];
          currTasks.splice(idx, 1);
          currTasks.push(temp);
        }
        localStorage.setItem("currTasks", JSON.stringify(currTasks));
        render();
      });
    });
  }

  function render() {
    let sum = "";
    let cardSum = "";

    let allTask = document.querySelector(".show-tasks");
    // let
    let cardAllTask = document.querySelector(".todo-content");

    currTasks.forEach((elem, idx) => {
      sum += `<div class="task">
              <button class="complete" style="background-color: ${
                elem.completed ? "#fff" : "transparent"
              }; opacity: ${elem.completed ? "0.9" : "1"};"></button>
              <h4 style="text-decoration: ${
                elem.completed ? "line-through" : "none"
              }; opacity: ${elem.completed ? "0.6" : "1"};">${elem.task}</h4>
              <button class="delete"><i class="ri-close-line"></i></button>
            </div>`;

      if (currTasks[idx].completed === false) {
        cardSum += `<div class="task-list">
              <button class="complete"></button>
              <h4>${elem.task}</h4>
            </div>`;
      }
    });

    allTask.innerHTML = sum;
    cardAllTask.innerHTML = cardSum;

    deleteTasks();
    completeTasks();
    completeTasksOnMainScreen();
  }

  function completeTasksOnMainScreen() {
    let taskDone = document.querySelectorAll(".task-list button.complete");
    let taskTexts = document.querySelectorAll(".task-list h4");
    taskDone.forEach((elem, idx) => {
      elem.addEventListener("click", () => {
        currTasks[idx].completed = !currTasks[idx].completed;
        if (currTasks[idx].completed) {
          let temp = currTasks[idx];
          currTasks.splice(idx, 1);
          currTasks.push(temp);
        }
        localStorage.setItem("currTasks", JSON.stringify(currTasks));
        render();
      });
    });
  }
  render();

  let form = document.querySelector(".todo-container .add-task form");
  let inp = document.querySelector(".todo-container .add-task form input");
  let textArea = document.querySelector(
    ".todo-container .add-task form textarea"
  );
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (inp.value.trim() !== "") {
      currTasks.unshift({
        task: inp.value,
        details: textArea.value,
        completed: false,
      });
      localStorage.setItem("currTasks", JSON.stringify(currTasks));
    } else {
      alert("Enter a valid task ! ");
    }
    render();
    inp.value = "";
    textArea.value = "";
  });
}
todoPage();

function dayplanner() {
  var dayPlanData = JSON.parse(localStorage.getItem("dayPlanData")) || {};

  let hours = Array.from({ length: 24 }, (_, idx) => {
    return `
      <h5>${idx === 0 ? "12" : idx}:00</h5>
      <span class="dotted"><i class="ri-more-2-line"></i></span>
      <span class="straight"></span>
      <h5>${(idx + 1) % 24}:00</h5>`;
  });

  function renderPlans() {
    let sum = "";
    let displaySum = "";

    hours.forEach((elem, idx) => {
      let savedData = dayPlanData[idx] || "";

      // ✅ Wrap value in quotes to handle spaces
      sum += `<div class="plan">
                <div class="bar"></div>
                <div class="timer">${elem}</div>
                <input id="${idx}" type="text" placeholder="..." autocomplete="off" value="${savedData}">
              </div>`;

      if (savedData !== "") {
        displaySum += `<div class="plans">
                          <div class="bar"></div>
                          <div class="content">
                            <div class="timer">${elem}</div>
                            <h4>${savedData}</h4>
                          </div>
                        </div>`;
      }
    });

    document.querySelector(".planner-container").innerHTML = sum;
    document.querySelector(".day-planner .day-planer-content").innerHTML =
      displaySum;

    let planInp = document.querySelectorAll(".plan input");

    planInp.forEach((elem) => {
      elem.addEventListener("input", () => {
        // ✅ Save to localStorage
        dayPlanData[elem.id] = elem.value;
        localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData));

        // ✅ Update ONLY the summary section live
        renderSummary();
      });
    });
  }

  // ✅ Separate function for summary so we don’t rebuild inputs every time
  function renderSummary() {
    let displaySum = "";

    hours.forEach((elem, idx) => {
      let savedData = dayPlanData[idx] || "";
      if (savedData !== "") {
        displaySum += `<div class="plans">
                          <div class="bar"></div>
                          <div class="content">
                            <div class="timer">${elem}</div>
                            <h4>${savedData}</h4>
                          </div>
                        </div>`;
      }
    });

    document.querySelector(".day-planner .day-planer-content").innerHTML =
      displaySum;
  }

  renderPlans();
}
dayplanner();

function motivationalQuote() {
  let motivationQuoteContent = document.querySelector(".moti-quote");
  let motivationAuthor = document.querySelector(".author");

  async function fetchQuote() {
    try {
      const response = await fetch("https://thequoteshub.com/api/");
      const data = await response.json();

      if (
        motivationQuoteContent &&
        motivationAuthor &&
        data.text.length >= 0 &&
        data.text.length <= 105
      ) {
        motivationQuoteContent.innerHTML = data.text;
        document.querySelector(
          ".quote-container h3"
        ).innerHTML = `" ${data.text} "`;
        motivationAuthor.innerHTML = `— ${data.author}`;
      } else {
        fetchQuote();
      }
    } catch (error) {
      console.error("Failed to fetch quote:", error);
    }
  }

  fetchQuote();

  setTimeout(() => {
    motivationalQuote();
  }, 5 * 60 * 1000);
}

motivationalQuote();

function clockDateTime() {
  function time() {
    const dt = new Date();

    let hours = dt.getHours();
    let minutes = dt.getMinutes();

    let hr,
      min,
      mer = 0;

    if (hours > 12) {
      hr = String(hours - 12).padStart("2", "0");
      min = String(minutes).padStart("2", "0");
      mer = "PM";
    } else {
      hr = String(hours).padStart("2", "0");
      min = String(minutes).padStart("2", "0");
      mer = "AM";
    }

    document.querySelector(".clock .time .hr").innerHTML = hr;
    document.querySelector(".clock .time .min").innerHTML = min;
    document.querySelector(".clock .time .meridian").innerHTML = mer;
  }

  function date() {
    const dt = new Date();

    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    let day = days[dt.getDay()];
    let month = months[dt.getMonth()];
    let date = dt.getDate();
    let year = dt.getFullYear();

    document.querySelector(
      ".date"
    ).innerHTML = `${day} | ${month} ${date} ${year}`;
  }

  setInterval(() => {
    time();
    date();
  }, 1000);
}

clockDateTime();

async function weather() {
  async function fetchWeather() {
    try {
      const response = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=22.5626&longitude=88.363&minutely_15=rain,relative_humidity_2m,precipitation,temperature_2m,wind_gusts_10m,wind_speed_80m,apparent_temperature"
      );
      const data = await response.json();

      document.querySelector(".degree-wrap h1").innerHTML =
        data.minutely_15.temperature_2m[1] + "°C";
      document.querySelector(".degree-wrap .cond").innerHTML =
        data.minutely_15.rain[1] + " %";
      document.querySelector(".details-wrap .wind").innerHTML =
        data.minutely_15.wind_speed_80m[1] + " km/h";
      document.querySelector(".details-wrap .humidity").innerHTML =
        data.minutely_15.relative_humidity_2m[1] + "%";
      document.querySelector(".details-wrap .preci").innerHTML =
        data.minutely_15.precipitation[1] + " mm";
    } catch (error) {
      console.error("Failed to fetch weather:", error);
    }
  }

  // Run once
  fetchWeather();

  // Run again whenever network comes back online
  window.addEventListener("online", fetchWeather);
}

weather();

function changeClockBgc() {
  if (
    window.addEventListener("online", () => {
      const randomNum = Math.floor(Math.random() * 1000); // to get a new image each time
      document.querySelector(
        ".clock-weather"
      ).style.backgroundImage = `url("https://picsum.photos/1920/1080?blur&random=${randomNum}")`;
    })
  );
}

changeClockBgc();

// document.querySelector(".clock-weather").addEventListener("click", () => {
//   changeClockBgc();
// });

function pomodoroTimer() {
  let defaultMode = short;
  let shSes = document.querySelector(".pomo-var #short-session");
  let longSes = document.querySelector(".pomo-var #long-session");

  let min = document.querySelector(".pomo-timer #m");
  let sec = document.querySelector(".pomo-timer #s");

  let st = document.querySelector(".pomo-btns #start");
  let pause = document.querySelector(".pomo-btns #pause");
  let rst = document.querySelector(".pomo-btns #reset");
}

// pomodoroTimer()
