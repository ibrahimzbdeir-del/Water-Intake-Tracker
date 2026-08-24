const goalInput = document.getElementById("goal");
const setGoalButton = document.getElementById("setGoal");

const currentDisplay =
    document.getElementById("current");

const goalDisplay =
    document.getElementById("goalDisplay");

const percentageDisplay =
    document.getElementById("percentage");

const progressCircle =
    document.querySelector(".progress-circle");

const customAmount =
    document.getElementById("customAmount");

const addCustomButton =
    document.getElementById("addCustom");

const resetButton =
    document.getElementById("reset");

const message =
    document.getElementById("message");


// Load saved data

let goal =
    Number(localStorage.getItem("waterGoal")) || 2000;

let current =
    Number(localStorage.getItem("waterCurrent")) || 0;


// Set initial values

goalInput.value = goal;

updateTracker();


// Add preset water buttons

document
    .querySelectorAll(".water-buttons button")
    .forEach(function(button) {

        button.addEventListener(
            "click",
            function() {

                const amount =
                    Number(
                        button.dataset.amount
                    );

                addWater(amount);

            }
        );

    });


// Set goal

setGoalButton.addEventListener(
    "click",
    function() {

        const newGoal =
            Number(goalInput.value);

        if (newGoal < 250) {

            message.textContent =
                "Please set a goal of at least 250 ml.";

            return;
        }

        goal = newGoal;

        localStorage.setItem(
            "waterGoal",
            goal
        );

        updateTracker();

        message.textContent =
            "Your daily water goal has been updated.";

    }
);


// Add custom amount

addCustomButton.addEventListener(
    "click",
    function() {

        const amount =
            Number(customAmount.value);

        if (amount <= 0) {

            message.textContent =
                "Please enter a valid water amount.";

            return;
        }

        addWater(amount);

        customAmount.value = "";

    }
);


// Add water

function addWater(amount) {

    current += amount;

    localStorage.setItem(
        "waterCurrent",
        current
    );

    updateTracker();


    if (current >= goal) {

        message.textContent =
            "🎉 Congratulations! You have reached your daily water goal.";

    } else {

        const remaining =
            goal - current;

        message.textContent =
            `Great! You have ${remaining} ml remaining today.`;

    }

}


// Update tracker

function updateTracker() {

    currentDisplay.textContent =
        current.toLocaleString();

    goalDisplay.textContent =
        goal.toLocaleString();


    let percentage =
        Math.round(
            (current / goal) * 100
        );


    if (percentage > 100) {
        percentage = 100;
    }


    percentageDisplay.textContent =
        percentage + "%";


    const degrees =
        percentage * 3.6;


    progressCircle.style.background =
        `conic-gradient(
            #42a5f5 ${degrees}deg,
            #dcebdd ${degrees}deg
        )`;

}


// Reset today's progress

resetButton.addEventListener(
    "click",
    function() {

        const confirmReset =
            confirm(
                "Reset today's water intake?"
            );

        if (!confirmReset) {
            return;
        }

        current = 0;

        localStorage.setItem(
            "waterCurrent",
            0
        );

        updateTracker();

        message.textContent =
            "Today's water intake has been reset.";

    }
);