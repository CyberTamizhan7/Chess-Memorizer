
function number_to_letter(num){
    const n_t_l_dict = {
        1:'a',
        2:'b',
        3:'c',
        4:'d',
        5:'e',
        6:'f',
        7:'g',
        8:'h'
    }
    return n_t_l_dict[num];
}

function letter_to_number(letter){
    const l_t_n_dict = {
        'a':1,
        'b':2,
        'c':3,
        'd':4,
        'e':5,
        'f':6,
        'g':7,
        'h':8
    }
    return l_t_n_dict[letter];
}

let gameOverTriggered=false;
function triggerGameOver(){
    if(gameOverTriggered) return;
    gameOverTriggered = true;
    container.style.display = "none";
    result_container.style.display = "flex";
    result_container.style.flexDirection = "column";
    r_username.textContent = username;
    r_time_spent.textContent = 60-timeCounter+" seconds";
    r_score.textContent = score.textContent;

    fetch(`${window.location.origin}/save_result`,{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: localStorage.getItem("username"),
            score: parseInt(score.textContent),
            time_spent: 60-timeCounter
        })
    });
}

function removeLife(lifeElement) {
    lifeElement.style.transform = "scale(1.5)";
    setTimeout(() => {
        lifeElement.style.opacity = "0";
        setTimeout(() => {
            lifeElement.style.display = "none";
        }, 1000);
    }, 350);
}

function left_button_click(){
    let notation = l_button.textContent;
    if (answers[notation] == 1){
        score.textContent = parseInt(score.textContent)+1;
    }
    else{
        if (remainingLife==3){
            removeLife(life3);
        }
        else if (remainingLife==2){
            removeLife(life2);
        }
        else if (remainingLife==1){
            removeLife(life1);
            triggerGameOver();
        }
        remainingLife--;
    }
    l_button.textContent = questions[questionNum];
    r_button.textContent = questions[questionNum];
    questionNum++;
}

function right_button_click(){
    let notation = r_button.textContent;
    if (answers[notation] == 0){
        score.textContent = parseInt(score.textContent)+1;
    }
    else{
        if (remainingLife==3){
            removeLife(life3);
        }
        else if (remainingLife==2){
            removeLife(life2);
        }
        else if (remainingLife==1){
            removeLife(life1);
            triggerGameOver();
        }
        remainingLife--;
    }
    l_button.textContent = questions[questionNum];
    r_button.textContent = questions[questionNum];
    questionNum++;
}

// Mapping Squares with colors logic
const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const ranks = ['1', '2', '3', '4', '5', '6', '7', '8'];
const answers = {};

for(let i=0;i<files.length;i++){
    for(let j=0;j<ranks.length;j++){
        let color = -1;
        let square = files[i]+ranks[j];
        let sum = letter_to_number(files[i]) + parseInt(ranks[j]);
        if(sum%2==0){
            color=1;
        }
        else{
            color=0;
        }
        answers[square] = color;
    }
}

// Shuffle
const allKeys = Object.keys(answers); // 64 keys
let questions = [];

for(let i = 0; i < 1000; i++){
    const randomIndex = Math.floor(Math.random() * allKeys.length);
    questions.push(allKeys[randomIndex]);
}


const username = localStorage.getItem("username");

let count=3;
let timeCounter=60;
let questionNum=0;
let remainingLife=3;
const container = document.getElementById("container");
const countdown = document.getElementById("countdown");
const timer = document.getElementById("timer");
const l_button = document.getElementById("left_button");
const r_button = document.getElementById("right_button");
l_button.disabled=true;
r_button.disabled=true;
const score = document.getElementById("score");
const life1 = document.getElementById("life1");
const life2 = document.getElementById("life2");
const life3 = document.getElementById("life3");
const result_container = document.getElementById("result_container");
const r_username = document.getElementById("r_username");
const r_time_spent = document.getElementById("r_time_spent");
const r_score = document.getElementById("r_score");
const interval = setInterval(() => {
    count--;
    if(count>0){
        countdown.textContent = count;
        countdown.style.animation = "none";
        countdown.offsetHeight;
        countdown.style.animation = "pop 1s ease forwards";
    }
    else{
        clearInterval(interval);
        countdown.textContent = "Go!";
        countdown.style.animation = "none";
        countdown.offsetHeight;
        countdown.style.animation = "pop 1s ease forwards";
        setTimeout(() => {
            countdown.style.display = "none";
            container.style.filter = "blur(0px)";
            l_button.disabled=false;
            r_button.disabled=false;
        }, 1000);
    }
}, 1000);

setTimeout(() => {
    const timerInterval = setInterval(() => {
        timeCounter--;
        if(timeCounter>=10){
            timer.textContent = "00:" + timeCounter;
        }
        else if(timeCounter<=10 && timeCounter>=0){
            timer.textContent = "00:0" + timeCounter;
        }
        if (timeCounter==0){
            setTimeout(() => {
                triggerGameOver();
            }, 2000);
        }
    }, 1000);
}, 4000);
