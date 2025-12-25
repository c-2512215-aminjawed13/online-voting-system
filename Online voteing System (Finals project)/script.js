// ===== SELECT ELEMENTS =====
const candidates = document.querySelectorAll(".candidate");
const confirmBtn = document.getElementById("confirmVote");
const endBtn = document.getElementById("endVoting");
const message = document.querySelector("#message p");
const resultSection = document.getElementById("result");
const resultData = document.getElementById("resultData");

// ===== DATA =====
let selectedCandidate = null;
let votedNICs = [];

// vote count object
let votes = {
    "Ahmed Raza Khan": 0,
    "Muhammad Bilal Shaikh": 0,
    "Hassan Ali Siddiqui": 0,
    "Usman Farooq Malik": 0
};

// ===== CANDIDATE SELECTION =====
candidates.forEach(candidate => {
    candidate.addEventListener("click", () => {
        candidates.forEach(c => c.classList.remove("selected"));
        candidate.classList.add("selected");
        selectedCandidate = candidate.dataset.name;
    });
});

// ===== CONFIRM VOTE =====
confirmBtn.addEventListener("click", () => {

    const nic = document.getElementById("nic").value.trim();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!nic || !name || !email) {
        alert("Please fill all fields");
        return;
    }

    if (!selectedCandidate) {
        alert("Please select a candidate");
        return;
    }

    if (votedNICs.includes(nic)) {
        alert("This NIC has already voted");
        return;
    }

    const ok = confirm(
        "Are you sure you want to vote for " + selectedCandidate + "?"
    );

    if (!ok) return;

    // save vote
    votedNICs.push(nic);
    votes[selectedCandidate]++;

    message.textContent =
        "Your vote has been recorded. Please wait for result.";

    // reset for next voter
    document.getElementById("nic").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    candidates.forEach(c => c.classList.remove("selected"));
    selectedCandidate = null;
});

// ===== END VOTING & SHOW RESULT =====
endBtn.addEventListener("click", () => {

    confirmBtn.disabled = true;
    candidates.forEach(c => c.style.pointerEvents = "none");

    resultSection.style.display = "block";
    resultData.innerHTML = "";

    // find winner
    let winner = "";
    let maxVotes = -1;

    for (let candidate in votes) {
        if (votes[candidate] > maxVotes) {
            maxVotes = votes[candidate];
            winner = candidate;
        }
    }

    // show results
    for (let candidate in votes) {
        const div = document.createElement("div");
        div.textContent = `${candidate}: ${votes[candidate]} votes`;

        if (candidate === winner) {
            div.style.fontWeight = "bold";
            div.style.color = "green";
        }

        resultData.appendChild(div);
    }

    message.textContent = "Voting ended. Results announced.";
});

// ===== RESET ELECTION =====
const resetBtn = document.getElementById("resetElection");

resetBtn.addEventListener("click", () => {

    // reset data
    votedNICs = [];
    selectedCandidate = null;

    for (let candidate in votes) {
        votes[candidate] = 0;
    }

    // reset UI
    confirmBtn.disabled = false;
    candidates.forEach(c => {
        c.classList.remove("selected");
        c.style.pointerEvents = "auto";
    });

    resultSection.style.display = "none";
    resultData.innerHTML = "";
    message.textContent = "";

    document.getElementById("nic").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";

    alert("Election has been reset. Voting can start again.");
});
