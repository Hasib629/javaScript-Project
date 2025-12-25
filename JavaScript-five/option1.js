let RulesBox = document.querySelector(".RulesBox");
let Mybtn = document.querySelector(".Mybtn button");
let ExitButton = document.querySelector(".buttons .button1")
let ContinueButton = document.querySelector(".buttons .button2")
let QuestionsBody = document.querySelector(".QuestionsBody");
let Nextbtn = document.querySelector(".Nextbtn")
let MyOptions = document.querySelector(".MyOptions");

let TimeCount = document.querySelector(".QuestionsHeader .seconds");
let TimeLine = document.querySelector(".QuestionsHeader .time_line");


Mybtn.onclick = () => {
    RulesBox.classList.add("activeInfo");
}
ExitButton.onclick = () => {
    RulesBox.classList.remove("activeInfo");
}
ContinueButton.onclick = () => {
    RulesBox.classList.remove("activeInfo");
    QuestionsBody.classList.add("activeInfo2");

    StartTimer(15);

    ShowAnswer(0);

    StartTimeLine(0);
}

let que_count = 0;
let Counter;
let TimeValue = 15;

let CountLine;


Nextbtn.onclick = () => {
    if (que_count < MainQuestion.length - 1) {
        que_count++
        ShowAnswer(que_count)

    } else {
        console.log("Nice you have finised your task")
    }

    clearInterval(Counter);
    StartTimer(TimeValue);

    clearInterval(CountLine);
    StartTimeLine(0);

  Nextbtn.style.display = "none";
}



function ShowAnswer(index) {

    let que_text = document.querySelector(".text");
    let MyOptions = document.querySelector(".MyOptions");
    let total_que = document.querySelector(".total_que");

    let total_que_of = '<p>' + MainQuestion[index].numb + ' of 5 Questions</p>'

    let que_tag = '<span>' + MainQuestion[index].numb + '.' + MainQuestion[index].question + '</span>'

    let que_option = '<div class="option">' + MainQuestion[index].options[0] + '</div>'
        + '<div class="option">' + MainQuestion[index].options[1] + '</div>'
        + '<div class="option">' + MainQuestion[index].options[2] + '</div>'
        + '<div class="option">' + MainQuestion[index].options[3] + '</div>'

    que_text.innerHTML = que_tag;
    MyOptions.innerHTML = que_option;
    total_que.innerHTML = total_que_of;

    const Options = MyOptions.querySelectorAll(".option");

    for (let i = 0; i < Options.length; i++) {
        Options[i].setAttribute("onclick", "optionSelected(this)");
    }

}


let TickIcon = `<div class="Tick"><i class="fa-solid fa-check" style="color: #22511f;"></i></div>`
let CrossIcon = `<div class="Cross"><i class="fa-solid fa-circle-xmark" style="color: #e60a0a;"></i></div>`



function optionSelected(Answer) {
    clearInterval(Counter);
    clearInterval(CountLine);

    let userAns = Answer.textContent;
    let correctAns = MainQuestion[que_count].answer;
    let MyOptions = document.querySelector(".MyOptions");

    let alloption = MyOptions.children.length;

    if (userAns == correctAns) {
        Answer.classList.add("Correct")
        Answer.insertAdjacentHTML("beforeend", TickIcon)
    } else {
        Answer.classList.add("InCorrect")
        Answer.insertAdjacentHTML("beforeend", CrossIcon)

        for (let i = 0; i < alloption; i++) {
            if (MyOptions.children[i].textContent == correctAns) {
                MyOptions.children[i].setAttribute("class", "option Currect")
                MyOptions.children[i].insertAdjacentHTML("beforeend", TickIcon)
            }
        }
    }

    for (let i = 0; i < alloption; i++) {
        MyOptions.children[i].classList.add("Disable");
    }

    Nextbtn.style.display = "block";


}


function StartTimer(time) {
    Counter = setInterval(Timer, 1000)
    function Timer() {
        TimeCount.textContent = time
        time--
        if (time < 9) {
            let Addzero = TimeCount.textContent;
            TimeCount.textContent = 0 + Addzero;
        }
        if (time < 1) {
            TimeCount.textContent = "00"
        }
    }
}

function StartTimeLine(time) {
    CountLine = setInterval(Timer, 50)
    function Timer() {
        time += 1
        TimeLine.style.width = time + "px"
        if (time > 319) {
            clearInterval(CountLine)
        }
    }
}