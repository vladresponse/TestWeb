document.addEventListener("DOMContentLoaded", () => {
    const addButton = document.querySelector("#add");
    const gameButton = document.querySelector("#gameBut");
    if (addButton) {
        addButton.addEventListener("click", (event) => {add_to_table(event);})
    }
    if (gameButton) {
        refresh(document.querySelector("#primer"), get_random());
        gameButton.addEventListener("click", (event) => {game(event);})
    }  
})

function add_to_table (e) {
    const parent = e.target.parentElement;
    const name = parent.querySelector("#name input").value;
    const email = parent.querySelector("#email input").value;

    if (name && email) {
        let scopeLast = document.querySelector("body main div table tbody #last th");
        console.log(scopeLast);
        const lastNum = parseInt(scopeLast.innerHTML) + 1;
        scopeLast.parentElement.removeAttribute("id");

        
        const tr = document.createElement("tr");
        const th = document.createElement("th");
        const nameTd = document.createElement("td");
        const emailTd = document.createElement("td");
        
        tr.setAttribute("id", "last");
        th.innerHTML = lastNum.toString();
        nameTd.innerHTML = name;
        emailTd.innerHTML = email;

        tr.append(th);
        tr.append(nameTd);
        tr.append(emailTd);

        scopeLast.parentElement.parentElement.append(tr);
    }
}


function game(e) {
    const eDiv = e.target.parentElement;
    const primer = document.querySelector("#primer");
    const input = eDiv.querySelector("#gameInp");
    
    if (!input) {
        return
    }

    let nums = primer.innerHTML.match(/\d+/g);
    for (let i = 0; i < 2; i++) {
        nums[i] = parseInt(nums[i]);
    }
    const maxScore = document.querySelector("#MaxScore");
    const score = document.querySelector("#Score");
    const attempt = document.querySelector("#attempt");

    if (parseInt(input.value) == nums[0] + nums[1])
    {
        let currentScore = parseInt(score.innerHTML.replace("Score: ", ""));
        const currentMax = parseInt(maxScore.innerHTML.replace("Max Score: ", ""));

        console.log(currentMax);

        currentScore++;
        score.innerHTML = "Score: " + currentScore;
        if (currentScore > currentMax) {
            maxScore.innerHTML = "Max Score: " + currentScore; 
        }

        attempt.innerHTML = parseInt(attempt.innerHTML) + 1;
    }
    else
    {
        attempt.innerHTML = parseInt(attempt.innerHTML) + 1;
    }

    if (parseInt(attempt.innerHTML) == 11) {
        attempt.innerHTML = 1;
        score.innerHTML = "Score: " + 0;
    }
    refresh(primer, get_random());
}

function refresh(div, nums) {
    div.innerHTML = nums[0] + " + " + nums[1];
}

function get_random() {
    return [Math.floor(Math.random() * 11), Math.floor(Math.random() * 11)];
}