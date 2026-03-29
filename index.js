const quiz = [
    {
        question:"ファイナルファンタジーIVの主人公の名前は？",
        answers:[
            "フリオニール",
            "クラウド",
            "ティーダ",
            "セシル",
        ],
        correct:"セシル",
    },
    {
        question:"ファイナルファンタジーIVの主人公の名前は？",
        answers:[
            "aaaaaaaaa",
            "クラウド",
            "ティーダ",
            "セシル",
        ],
        correct:"セシル",
    },
    {
        question:"ファイナルファンタジーIVの主人公の名前は？",
        answers:[
            "フリオニール",
            "gggggggg",
            "ティーダ",
            "セシル",
        ],
        correct:"セシル",
    },
]


const $button = document.getElementsByTagName("button");
let quizIndex = 0;
let score = 0;



const setupQuiz = () => {
    document.getElementById("js-question").textContent = quiz[quizIndex].question;
    for (let buttonLength = 0; buttonLength < $button.length; buttonLength++) {
        $button[buttonLength].textContent = quiz[quizIndex].answers[buttonLength];
    };
};

setupQuiz();

const clickHandler = (e) => {
    if (quiz[quizIndex].correct === e.target.textContent) {
        window.alert("正解！");
        score++;
    } else {
        window.alert("不正解！");
    };

    quizIndex++;

    if (quizIndex < quiz.length) {
        setupQuiz();
    } else {
        window.alert("終了！あなたの正解数は" + score + "/" + quiz.length + "です！")
    };

};


for (let handlerIndex = 0; handlerIndex < $button.length; handlerIndex++) {
    $button[handlerIndex].addEventListener("click", (e) => {
    clickHandler(e);
    });  
}
