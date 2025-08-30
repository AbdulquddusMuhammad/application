let PatientoNamo;
let patientChartInstance;

let username = "coalition";
let password = "skills-test";

let auth = btoa(`${username}:${password}`);

fetch("https://fedskillstest.coalitiontechnologies.workers.dev", {
  headers: {
    Authorization: `Basic ${auth}`,
  },
})
  .then((response) => {
    if (!response.ok) throw response;
    return response.json();
  })
  .then((data) => {
    let userProfile;
    function userProfilo(name2use = "Jessica Taylor") {
      userProfile = data.filter((user) => {
        return user.name === name2use;
      });

      // console.log(userProfilo());

      // console.log(userProfile[0]);
      // console.log(userProfile[0].diagnosis_history);
      let newSys = [];
      let newDis = [];
      let monthAxis = [];
      userProfile[0].diagnosis_history.forEach((bp) => {
        //   console.log(bp.blood_pressure.systolic.value);
        //   console.log(bp.month);
        monthAxis.push(`${bp.month.slice(0, 3)},${bp.year}`);
        newSys.push(bp.blood_pressure.systolic.value);
        newDis.push(bp.blood_pressure.diastolic.value);
      });
      // console.log(newSys);
      // console.log(newDis);
      // console.log(monthAxis);
      const userProfileImg = document.querySelector(".userProfileImg");
      const userProfileName = document.querySelector(".userName");
      const userProfileDOB = document.querySelector(".dateOfBirth");
      const genderImg = document.querySelector(".gender");
      const gendertype = document.querySelector(".gendertype");
      const contactInfo = document.querySelector(".contactInfo");
      const emergencyContact = document.querySelector(".emergencyContact");
      const insuranceProvider = document.querySelector(".insuranceProvider");
      let dateUnFor = new Date(userProfile[0].date_of_birth);
      let formattedDate = dateUnFor.toLocaleDateString("en-us", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      // console.log(userProfileImg.src);
      userProfileImg.src = userProfile[0].profile_picture;
      userProfileName.innerText = userProfile[0].name;
      userProfileDOB.innerText = formattedDate;
      gendertype.innerText = userProfile[0].gender;
      contactInfo.innerText = userProfile[0].phone_number;
      emergencyContact.innerText = userProfile[0].emergency_contact;
      insuranceProvider.innerText = userProfile[0].insurance_type;
      if (userProfile[0].gender === "Female") {
        genderImg.src = "./female_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg";
      } else {
        genderImg.src = "./male_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg";
      }

      // console.log(userProfile[0].diagnosis_history[0].respiratory_rate.value);
      // console.log(userProfile[0].diagnosis_history[0].respiratory_rate.levels);

      let latestdiastolic = document.querySelector("#diastolic");
      let diastolicStatus = document.querySelector("#diastolic-status");
      let latestSystolic = document.querySelector("#systolic");
      let systolicStatus = document.querySelector("#systolic-status");
      let latestRespiratoryRate = document.querySelector("#respiratoryRate");
      let respiratoryRateStatus = document.querySelector("#respiratoryRate-status");
      let latestTemperature = document.querySelector("#temperature");
      let temperatureStatus = document.querySelector("#temperature-status");
      let latestHeartRate = document.querySelector("#heartRate");
      let heartRateStatus = document.querySelector("#heartRate-status");

      latestdiastolic.textContent = userProfile[0].diagnosis_history[0].blood_pressure.diastolic.value;
      latestSystolic.textContent = userProfile[0].diagnosis_history[0].blood_pressure.systolic.value;
      latestRespiratoryRate.textContent = userProfile[0].diagnosis_history[0].respiratory_rate.value + " bpm";
      respiratoryRateStatus.textContent = userProfile[0].diagnosis_history[0].respiratory_rate.levels;
      latestTemperature.textContent = userProfile[0].diagnosis_history[0].temperature.value + " °F";
      temperatureStatus.textContent = userProfile[0].diagnosis_history[0].temperature.levels;
      latestHeartRate.textContent = userProfile[0].diagnosis_history[0].heart_rate.value + " bpm";

      let the_D_Level = userProfile[0].diagnosis_history[0].blood_pressure.diastolic.levels;
      let the_S_Level = userProfile[0].diagnosis_history[0].blood_pressure.systolic.levels;
      let the_HB_Level = userProfile[0].diagnosis_history[0].heart_rate.levels;

      if (the_HB_Level === "Lower than Average") {
        heartRateStatus.innerHTML = `<img class="mr-2" src="./ArrowDown.svg" alt="" /> ${the_HB_Level}`;
      } else if (the_HB_Level === "Higher than Average") {
        heartRateStatus.innerHTML = `<img class="mr-2" src="./ArrowUp.svg" alt="" /> ${the_HB_Level}`;
      }

      if (the_D_Level === "Lower than Average") {
        diastolicStatus.innerHTML = `<img class="mr-3" src="./ArrowDown.svg" alt="" /> ${the_D_Level}`;
      } else if (the_D_Level === "Higher than Average") {
        diastolicStatus.innerHTML = `<img class="mr-3" src="./ArrowUp.svg" alt="" /> ${the_D_Level}`;
      }

      if (the_S_Level === "Lower than Average") {
        systolicStatus.innerHTML = `<img class="mr-3" src="./ArrowDown.svg" alt="" /> ${the_S_Level}`;
      } else if (the_S_Level === "Higher than Average") {
        systolicStatus.innerHTML = `<img class="mr-3" src="./ArrowUp.svg" alt="" /> ${the_S_Level}`;
      }

      // All patients Section
      // All patients Section
      // All patients Section

      const allPatients = document.querySelector(".allPatients");

      const searchField = document.querySelector(".searchField");
      searchField.addEventListener("input", (e) => {
        // console.log(e.target.value);
        let filteredData = [];

        data.forEach((d) => {
          let allNames = d.name.toLowerCase();
          let myInput = e.target.value.toLowerCase();
          if (allNames.includes(myInput)) {
            filteredData.push(d);
          }
        });
        console.log(filteredData);
        allPatientsNames(filteredData);
        selectPatientProfile();
      });

      // console.log("filteredData");
      // data.forEach((d) => {
      // console.log(d.name);
      // });

      function allPatientsNames(dataToUse = data) {
        allPatients.innerHTML = "";
        dataToUse.forEach((patient) => {
          // console.log(userProfile[0].name === patient.name);
          // console.log(patient.name);
          allPatients.innerHTML += `
          <div class="singlePatient hover:bg-[#F6F7F8] py-4 flex justify-between px-3 pr-6" style="${
            patient.name === userProfile[0].name ? "background-color:#D8FCF7;" : "background-color: white;"
          }">
            <div class="flex">
              <img class="w-[48px] h-[48px]" src="${patient.profile_picture}" alt="" />
              <div class="flex flex-col ml-4">
                <span class="patientName">${patient.name}</span>
                <span class="font-normal text-[#707070]">${patient.gender} ${patient.age}</span>
              </div>
            </div>
            <div class="flex items-center w-[17.9375px] justify-center">
              <img class="rotate-90" src="./more_vert_FILL0_wght300_GRAD0_opsz24.svg" alt="" />
            </div>
          </div>`;
        });
      }

      allPatientsNames();

      function selectPatientProfile() {
        const singlePatient = document.querySelectorAll(".singlePatient");
        singlePatient.forEach((pat) => {
          pat.addEventListener("click", () => {
            // console.log("clicked");
            let patName = pat.querySelector(".patientName").textContent;
            // console.log(patName);
            PatientoNamo = patName;
            // console.log(PatientoNamo);
            userProfilo(PatientoNamo);
            monthRangeSelection();
          });
        });
      }

      selectPatientProfile();

      const patHeadInfo = document.querySelector(".patHeadInfo");
      const resultsDiag = document.querySelector(".resultsDiag");
      resultsDiag.innerHTML = "";
      // console.log("userProfile[0].diagnostic_list");
      // console.log(userProfile[0].diagnostic_list);
      let patientsHistory = userProfile[0].diagnostic_list;

      patientsHistory.forEach((patHist) => {
        //   console.log("patHist");
        //   console.log(patHist);

        //   let patDiagDat = `
        //           <div class="results grid gap-4 mt-4 font-semibold text-[.7rem] text-gray-500 grid-cols-[3fr_4fr_2fr]">
        //             <div class="p-4">${patHist.name}</div>
        //             <div class="p-4">${patHist.description}</div>
        //             <div class="p-4">${patHist.status}</div>
        //           </div>`;
        let patDiagDat = document.createElement("div");
        let patHistName = document.createElement("div");
        let patHistDescription = document.createElement("div");
        let patHistStatus = document.createElement("div");

        resultsDiag.appendChild(patDiagDat);
        patHistName.textContent = patHist.name;
        patDiagDat.appendChild(patHistName);
        patHistDescription.textContent = patHist.description;
        patDiagDat.appendChild(patHistDescription);
        patHistStatus.textContent = patHist.status;
        patDiagDat.appendChild(patHistStatus);

        patDiagDat.classList.add("grid");
        patDiagDat.classList.add("gap-4");
        patDiagDat.classList.add("mt-4");
        patDiagDat.classList.add("[border-bottom:1px_solid_#F6F7F8]");
        patDiagDat.classList.add("text-gray-500");
        patDiagDat.classList.add("text-[0.7rem]");
        patDiagDat.classList.add("[&>div]:px-4");
        patDiagDat.classList.add("[&>div]:py-2");
        patDiagDat.classList.add("grid-cols-[3fr_4fr_2fr]");
      });
      let labResult = userProfile[0].lab_results;

      const resultsContainer = document.querySelector(".resultsContainer");

      resultsContainer.innerHTML = "";
      labResult.forEach((result) => {
        resultsContainer.innerHTML += `
          <div class="singleLabResult hover:bg-[#F6F7F8] flex justify-between mt-3 px-5 py-2">
            <span class="text-[.7rem] text-[#072635] text-center">${result}</span>
            <img class="h-[15px]" src="./download_FILL0_wght300_GRAD0_opsz24 (1).svg" alt="" />
          </div>
      `;
      });

      function insertChart(labelsRange = monthAxis.slice(0, 6)) {
        console.log(labelsRange);

        const patientChart = document.querySelector("#patientChart").getContext("2d");
        if (patientChartInstance) {
          patientChartInstance.destroy();
        }
        patientChartInstance = new Chart(patientChart, {
          type: "line", // you can change this to 'line', 'pie', 'doughnut', etc.
          data: {
            labels: labelsRange,
            datasets: [
              {
                label: "Systolic",
                data: newSys,
                backgroundColor: "#E66FD2",
                borderColor: "#C26EB4",
                borderWidth: 3,
                tension: 0.4,
                pointRadius: 6,
              },
              {
                label: "Diastolic",
                data: newDis,
                backgroundColor: "#8C6FE6",
                borderColor: "#7E6CAB",
                borderWidth: 3,
                tension: 0.4,
                pointRadius: 6,
              },
            ],
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                display: false,
              },
            },
            scales: {
              y: {
                beginAtZero: false,
              },
              x: {
                grid: {
                  display: false,
                },
              },
            },
          },
        });
      }

      insertChart();

      // //////////////////////////////////////////////////////////////////////////////////////////////////////
      // //////////////////////////////////////////////////////////////////////////////////////////////////////

      function monthRangeSelection() {
        let monthRange = document.querySelector("#monthRange");
        let dropdownContent = document.querySelector(".dropdownContent");
        let blanket = document.querySelector("#blanket");
        let body = document.querySelector("body");
        let monthOptions = document.querySelectorAll(".option");

        monthRange.innerHTML = "last 6 months" + '<img class="ml-3" src="./expand_more_FILL0_wght300_GRAD0_opsz24 (1).svg" alt="" />';

        monthOptions.forEach((opt) => {
          opt.addEventListener("click", () => {
            monthRange.innerHTML = opt.textContent + '<img class="ml-3" src="./expand_more_FILL0_wght300_GRAD0_opsz24 (1).svg" alt="" />';
            dropdownContent.classList.add("hidden");
            blanket.classList.add("hidden");
            function convertFuncCall() {
              if (opt.textContent === "Last 3 months") {
                insertChart(monthAxis.slice(0, 3));
              } else if (opt.textContent === "Last 6 months") {
                insertChart(monthAxis.slice(0, 6));
              } else if (opt.textContent === "Last 1 year") {
                insertChart(monthAxis.slice(0, 12));
              }
            }
            convertFuncCall();
          });
        });

        monthRange.addEventListener("click", () => {
          event.stopPropagation();
          dropdownContent.classList.toggle("hidden");
          blanket.classList.toggle("hidden");
          body.classList.toggle("noscroll");
        });

        dropdownContent.addEventListener("click", () => {
          if (!dropdownContent.classList.contains("hidden")) {
            dropdownContent.classList.add("hidden");
            body.classList.toggle("noscroll");
          }
        });

        document.addEventListener("click", () => {
          // console.log(blanket.classList.contains("hidden") === false);

          if (!blanket.classList.contains("hidden")) {
            blanket.classList.add("hidden");
            body.classList.remove("noscroll");
            dropdownContent.classList.add("hidden");
          }
        });
      }

      monthRangeSelection();
      // //////////////////////////////////////////////////////////////////////////////////////////////////////
      // //////////////////////////////////////////////////////////////////////////////////////////////////////

      return userProfile[0];
    }

    // userProfilo();
    userProfilo();
  });

function detectMobileAndShowMessage() {
  function isMobileUserAgent() {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    return /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
  }

  function isMobileScreen() {
    return window.innerWidth <= 768 || window.screen.width <= 768;
  }

  function isTouchDevice() {
    return "ontouchstart" in window || navigator.maxTouchPoints > 0;
  }

  function isMobileDevice() {
    return isMobileUserAgent() || (isMobileScreen() && isTouchDevice());
  }

  function showMobileMessage() {
    if (document.getElementById("mobile-overlay")) {
      return;
    }

    const overlay = document.createElement("div");
    overlay.id = "mobile-overlay";
    overlay.innerHTML = `
            <div class="mobile-message-container">
                <div class="mobile-message-content">
                    <h2>🖥️</h2>
                    <h3>Desktop Required</h3>
                    <p>This website was built with desktop viewing in mind.</p>
                    <p><strong>Please consider switching to a desktop or laptop computer to access this site.</strong></p>
                </div>
            </div>
        `;

    const style = document.createElement("style");
    style.textContent = `
            #mobile-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 10000;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
            }
            
            .mobile-message-container {
                background: white;
                border-radius: 15px;
                padding: 30px;
                margin: 20px;
                text-align: center;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                max-width: 400px;
                animation: slideIn 0.3s ease-out;
            }
            
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateY(-50px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .mobile-message-content h2 {
                font-size: 2.5em;
                margin: 0 0 15px 0;
            }
            
            .mobile-message-content h3 {
                color: #333;
                margin: 0 0 15px 0;
                font-size: 1.3em;
            }
            
            .mobile-message-content p {
                color: #666;
                line-height: 1.5;
                margin: 0 0 25px 0;
                font-size: 1em;
            }
            

        `;

    document.head.appendChild(style);
    document.body.appendChild(overlay);

    document.body.style.overflow = "hidden";
    document.body.style.pointerEvents = "none";
    overlay.style.pointerEvents = "all";
  }

  if (isMobileDevice()) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", showMobileMessage);
    } else {
      showMobileMessage();
    }
  }
}

detectMobileAndShowMessage();
