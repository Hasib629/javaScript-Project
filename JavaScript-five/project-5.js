let RulesBox = document.querySelector(".RulesBox");
let Mybtn = document.querySelector(".Mybtn button");
let ExitButton = document.querySelector(".buttons .button1");
let ContinueButton = document.querySelector(".buttons .button2");
let QuestionsBody = document.querySelector(".QuestionsBody");
let Nextbtn = document.querySelector(".Nextbtn");
let MyOptions = document.querySelector(".MyOptions");
let TimeCount = document.querySelector(".TimeCount .seconds");
let TimeLine = document.querySelector(".QuestionsHeader .time_line");

let naxtButtton = document.querySelector("footer .Nextbtn");

let Result_Box = document.querySelector(".Result_Box");
let Restart_Button = document.querySelector(".Result_buttons .Restart1");
let quit_Button = document.querySelector(".Result_buttons .quit");


Restart_Button.onclick = () => {
    Result_Box.classList.remove("ActiveResultBox")

    QuestionsBody.classList.add("activeInfo2");

    ShowAnswer(que_count);
    StartTimer(15)

    StartTimeLine(0);

    que_count=0   

    if (que_count < MainQuestion.length -2) {
        que_count++
        ShowAnswer(que_count)

        clearInterval(Counter);
        StartTimer(TimeValue);

        clearInterval(CountLine);
        StartTimer(widthValue);

        StartTimeLine(0)

        naxtButtton.style.display = "none";


    } else {
        console.log("Nice you have finised your task")
        ShowResultBox();
    } 
} 




quit_Button.onclick = () => {
    window.location.reload();
}

Mybtn.onclick = () => {
    RulesBox.classList.add("activeInfo");
}
ExitButton.onclick = () => {
    RulesBox.classList.remove("activeInfo");
}
ContinueButton.onclick = () => {
    RulesBox.classList.remove("activeInfo");
    QuestionsBody.classList.add("activeInfo2");

    ShowAnswer(0);
    StartTimer(15)

   StartTimeLine(0);
    

}




let que_count = 0;
let Counter;
let TimeValue = 15;

let CountLine;
let widthValue = 0;

let UserScore = 0;


Nextbtn.onclick = () => {
    if (que_count < MainQuestion.length - 1) {
        que_count++
        ShowAnswer(que_count)

        clearInterval(Counter);
        StartTimer(TimeValue);

        clearInterval(CountLine);
        StartTimer(widthValue);

        StartTimeLine(0)

        naxtButtton.style.display = "none";


    } else {
        console.log("Nice you have finised your task")
        ShowResultBox();
    }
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


    const Options = MyOptions.querySelectorAll(".option")


    for (let i = 0; i < Options.length; i++) {
        Options[i].setAttribute("onclick", "UserSelect(this)")
    }

}

let TickIcon = `<div class="Tick icon"><i class="fa-solid fa-check" style="color: #22511f;"></i></div>`
let CrossIcon = `<div class="Cross"><i class="fa-solid fa-circle-xmark" style="color: #e60a0a;"></i></div>`


function UserSelect(Answer) {
    clearInterval(Counter);
    clearInterval(CountLine);
    let UserAns = Answer.textContent;
    let CurrectAns = MainQuestion[que_count].answer;
    let MyOptions = document.querySelector(".MyOptions");

    let AllOption = MyOptions.children.length;

    if (UserAns == CurrectAns) {
        UserScore += 1
        Answer.classList.add("Correct")
        Answer.insertAdjacentHTML("beforeend", TickIcon)
    }
    else {
        Answer.classList.add("InCorrect")
        Answer.insertAdjacentHTML("beforeend", CrossIcon)

        for (let i = 0; i < AllOption; i++) {
            if (MyOptions.children[i].textContent == CurrectAns) {
                MyOptions.children[i].setAttribute("class", "option Correct")
                MyOptions.children[i].insertAdjacentHTML("beforeend", TickIcon)
            }
        }
    }

    for (let i = 0; i < AllOption; i++) {
        MyOptions.children[i].classList.add("Disable")
    }

    naxtButtton.style.display = "block";
}


function ShowResultBox() {
    RulesBox.classList.remove("activeInfo");
    QuestionsBody.classList.remove("activeInfo2");

    Result_Box.classList.add("ActiveResultBox");

    let score_text = document.querySelector(".score_text");
    if (UserScore <= 1) {
        let Span_taxt1 = `<span>Sorry You Got Only <p>${UserScore}</p> Out Of <p>5</p></span>`
        score_text.innerHTML = Span_taxt1;

    }
    else if (UserScore <= 3) {
        let Span_taxt2 = `<span>Carry On👍 You Got <p>${UserScore}</p> Out Of <p>5</p></span>`
        score_text.innerHTML = Span_taxt2;
    }
    else {
        let Span_taxt3 = `<span>congratulations👍 You Got <p>${UserScore}</p> Out Of <p>5</p></span>`
        score_text.innerHTML = Span_taxt3
    }

}






function StartTimer(time) {
    Counter = setInterval(Timer, 1000)
    function Timer() {
        TimeCount.textContent = time
        time--
        if (time < 9) {
            let addzero = TimeCount.textContent;
            TimeCount.textContent = 0 + addzero;
        }
        if (time < 0) {
            clearInterval(Counter)
            TimeCount.textContent = '00';
        }
    }
}



function StartTimeLine(time) {
    CountLine = setInterval(Timer, 50);
    function Timer() {
        time += 1
        TimeLine.style.width = time + "px"
        if (time > 319) {
            clearInterval(CountLine);
        }
    }
}