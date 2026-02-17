const questions = [
  {
    question: "Ibukota Indonesia?",
    answers: [
      { text: "Jakarta", correct: true },
      { text: "Bandung", correct: false },
      { text: "Surabaya", correct: false },
      { text: "Yogyakarta", correct: false },
    ]
  },
  {
    question: "Siapa penulis 'Harry Potter'?",
    answers: [
      { text: "J.K. Rowling", correct: true },
      { text: "Stephen King", correct: false },
      { text: "Agatha Christie", correct: false },
      { text: "J.R.R. Tolkien", correct: false },
    ]
  },
  {
    question: "Ada beraoa bulan dalam setahun?",
    answers: [
      { text: "12", correct: true },
      { text: "10", correct: false },
      { text: "11", correct: false },
      { text: "9", correct: false },
    ]
  },
  {
    question: "Siapa pahlawan kemerdekaan Indonesia?",
    answers: [
      { text: "Soekarno", correct: true },
      { text: "Sukarno Hatta", correct: false },
      { text: "Jenderal Sudirman", correct: false },
      { text: "R.A. Kartini", correct: false },
    ]
  },
  {
    question: "Planet yang dikenal sebagai Planet Merah?",
    answers: [
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Venus", correct: false },
      { text: "Saturnus", correct: false },
    ]
  },
  {
    question: "Apa hewan nasional Indonesia?",
    answers: [
      { text: "Garuda", correct: true },
      { text: "Harimau", correct: false },
      { text: "Komodo", correct: false },
      { text: "Orangutan", correct: false },
    ]
  },
  {
    question: "Siapa penemu telepon?",
    answers: [
      { text: "Alexander Graham Bell", correct: true },
      { text: "Nikola Tesla", correct: false },
      { text: "Thomas Edison", correct: false },
      { text: "Galileo Galilei", correct: false },
    ]
  },
  {
    question: "Sungai terpanjang di dunia?",
    answers: [
      { text: "Nile", correct: true },
      { text: "Amazon", correct: false },
      { text: "Yangtze", correct: false },
      { text: "Mississippi", correct: false },
    ]
  },
  {
    question: "Hari Kemerdekaan Indonesia jatuh pada?",
    answers: [
      { text: "17 Agustus", correct: true },
      { text: "1 Juni", correct: false },
      { text: "20 Mei", correct: false },
      { text: "10 November", correct: false },
    ]
  },
  {
    question: "Negara dengan populasi terbesar di dunia?",
    answers: [
      { text: "China", correct: true },
      { text: "India", correct: false },
      { text: "Amerika Serikat", correct: false },
      { text: "Indonesia", correct: false },
    ]
  },
  {
    question: "Benua terkecil di dunia?",
    answers: [
      { text: "Australia", correct: true },
      { text: "Eropa", correct: false },
      { text: "Afrika", correct: false },
      { text: "Antartika", correct: false },
    ]
  },
  {
    question: "Siapa penemu lampu pijar?",
    answers: [
      { text: "Thomas Edison", correct: true },
      { text: "Nikola Tesla", correct: false },
      { text: "Benjamin Franklin", correct: false },
      { text: "Michael Faraday", correct: false },
    ]
  },
  {
    question: "Gunung tertinggi di dunia?",
    answers: [
      { text: "Mount Everest", correct: true },
      { text: "K2", correct: false },
      { text: "Kangchenjunga", correct: false },
      { text: "Lhotse", correct: false },
    ]
  },
  {
    question: "Siapa presiden pertama Amerika Serikat?",
    answers: [
      { text: "George Washington", correct: true },
      { text: "Abraham Lincoln", correct: false },
      { text: "Thomas Jefferson", correct: false },
      { text: "John Adams", correct: false },
    ]
  },
  {
    question: "Hewan tercepat di darat?",
    answers: [
      { text: "Cheetah", correct: true },
      { text: "Singa", correct: false },
      { text: "Kuda", correct: false },
      { text: "Serigala", correct: false },
    ]
  },
  {
    question: "Negara dengan bendera merah putih?",
    answers: [
      { text: "Indonesia", correct: true },
      { text: "Polandia", correct: false },
      { text: "Monako", correct: false },
      { text: "Kanada", correct: false },
    ]
  },
  {
    question: "Planet terbesar di tata surya?",
    answers: [
      { text: "Jupiter", correct: true },
      { text: "Saturnus", correct: false },
      { text: "Neptunus", correct: false },
      { text: "Bumi", correct: false },
    ]
  },
  {
    question: "Negara terkenal dengan Menara Eiffel?",
    answers: [
      { text: "Prancis", correct: true },
      { text: "Italia", correct: false },
      { text: "Spanyol", correct: false },
      { text: "Belanda", correct: false },
    ]
  },
  {
    question: "Apa ibu kota Jepang?",
    answers: [
      { text: "Tokyo", correct: true },
      { text: "Kyoto", correct: false },
      { text: "Osaka", correct: false },
      { text: "Hiroshima", correct: false },
    ]
  },
  {
    question: "Bulan berapa yang memiliki hari paling sedikit?",
    answers: [
      { text: "Februari", correct: true },
      { text: "April", correct: false },
      { text: "Juni", correct: false },
      { text: "November", correct: false },
    ]
  },
  {
    question: "Siapa penulis 'The Lord of The Rings'?",
    answers: [
      { text: "J.R.R. Tolkien", correct: true },
      { text: "George R.R. Martin", correct: false },
      { text: "C.S. Lewis", correct: false },
      { text: "J.K. Rowling", correct: false },
    ]
  },
  {
    question: "Hewan yang bisa terbang?",
    answers: [
      { text: "Burung", correct: true },
      { text: "Kucing", correct: false },
      { text: "Kuda", correct: false },
      { text: "Ikan", correct: false },
    ]
  },
  {
    question: "Negara terluas di dunia?",
    answers: [
      { text: "Rusia", correct: true },
      { text: "Kanada", correct: false },
      { text: "China", correct: false },
      { text: "Amerika Serikat", correct: false },
    ]
  },
  {
    question: "Siapa penemu pesawat terbang?",
    answers: [
      { text: "Wright Bersaudara", correct: true },
      { text: "Leonardo da Vinci", correct: false },
      { text: "Thomas Edison", correct: false },
      { text: "Nikola Tesla", correct: false },
    ]
  },
  {
    question: "Siapa penulis 'Romeo and Juliet'?",
    answers: [
      { text: "William Shakespeare", correct: true },
      { text: "Charles Dickens", correct: false },
      { text: "Mark Twain", correct: false },
      { text: "Leo Tolstoy", correct: false },
    ]
  },
  {
    question: "Negara yang terkenal dengan piramidanya?",
    answers: [
      { text: "Mesir", correct: true },
      { text: "Yunani", correct: false },
      { text: "Italia", correct: false },
      { text: "Meksiko", correct: false },
    ]
  },
  {
    question: "Siapa presiden Indonesia saat ini?",
    answers: [
      { text: "Joko Widodo", correct: true },
      { text: "Megawati Soekarnoputri", correct: false },
      { text: "Susilo Bambang Yudhoyono", correct: false },
      { text: "Abdurrahman Wahid", correct: false },
    ]
  },
  {
    question: "Planet yang dikenal sebagai Planet Biru?",
    answers: [
      { text: "Bumi", correct: true },
      { text: "Neptunus", correct: false },
      { text: "Uranus", correct: false },
      { text: "Mars", correct: false },
    ]
  },
  {
    question: "Negara terkenal dengan Opera House?",
    answers: [
      { text: "Australia", correct: true },
      { text: "Amerika Serikat", correct: false },
      { text: "Kanada", correct: false },
      { text: "Inggris", correct: false },
    ]
  },
  {
    question: "Siapa penulis 'Sherlock Holmes'?",
    answers: [
      { text: "Arthur Conan Doyle", correct: true },
      { text: "Agatha Christie", correct: false },
      { text: "Edgar Allan Poe", correct: false },
      { text: "Dan Brown", correct: false },
    ]
  },
  {
    question: "Hewan yang hidup di air?",
    answers: [
      { text: "Ikan", correct: true },
      { text: "Ayam", correct: false },
      { text: "Kelinci", correct: false },
      { text: "Kucing", correct: false },
    ]
  },
  {
    question: "Ibukota Inggris?",
    answers: [
      { text: "London", correct: true },
      { text: "Manchester", correct: false },
      { text: "Birmingham", correct: false },
      { text: "Liverpool", correct: false },
    ]
  },
  {
    question: "Siapa penulis 'Alice in Wonderland'?",
    answers: [
      { text: "Lewis Carroll", correct: true },
      { text: "J.K. Rowling", correct: false },
      { text: "Mark Twain", correct: false },
      { text: "C.S. Lewis", correct: false },
    ]
  },
  {
    question: "Negara terkenal dengan sushi?",
    answers: [
      { text: "Jepang", correct: true },
      { text: "Korea Selatan", correct: false },
      { text: "Thailand", correct: false },
      { text: "China", correct: false },
    ]
  },
  {
    question: "Siapa penemu internet?",
    answers: [
      { text: "Tim Berners-Lee", correct: true },
      { text: "Bill Gates", correct: false },
      { text: "Steve Jobs", correct: false },
      { text: "Nikola Tesla", correct: false },
    ]
  },
  {
    question: "Benua yang memiliki jumlah negara terbanyak?",
    answers: [
      { text: "Afrika", correct: true },
      { text: "Asia", correct: false },
      { text: "Eropa", correct: false },
      { text: "Amerika Selatan", correct: false },
    ]
  },
  {
    question: "Siapa penemu lampu neon?",
    answers: [
      { text: "Georges Claude", correct: true },
      { text: "Thomas Edison", correct: false },
      { text: "Nikola Tesla", correct: false },
      { text: "Michael Faraday", correct: false },
    ]
  },
  {
    question: "Negara dengan piramidanya?",
    answers: [
      { text: "Mesir", correct: true },
      { text: "Peru", correct: false },
      { text: "Italia", correct: false },
      { text: "Yunani", correct: false },
    ]
  },
  {
    question: "Hewan yang bisa berubah warna?",
    answers: [
      { text: "Kameleon", correct: true },
      { text: "Ular", correct: false },
      { text: "Kuda", correct: false },
      { text: "Harimau", correct: false },
    ]
  },
  {
    question: "Negara yang terkenal dengan pizza?",
    answers: [
      { text: "Italia", correct: true },
      { text: "Prancis", correct: false },
      { text: "Amerika Serikat", correct: false },
      { text: "Spanyol", correct: false },
    ]
  },
  {
    question: "Siapa penemu radio?",
    answers: [
      { text: "Guglielmo Marconi", correct: true },
      { text: "Alexander Graham Bell", correct: false },
      { text: "Thomas Edison", correct: false },
      { text: "Nikola Tesla", correct: false },
    ]
  },
  {
    question: "Benua yang dikenal sebagai Benua Hitam?",
    answers: [
      { text: "Afrika", correct: true },
      { text: "Asia", correct: false },
      { text: "Eropa", correct: false },
      { text: "Amerika", correct: false },
    ]
  },
  {
    question: "Hewan yang hidup di kutub?",
    answers: [
      { text: "Penguin", correct: true },
      { text: "Kanguru", correct: false },
      { text: "Gajah", correct: false },
      { text: "Harimau", correct: false },
    ]
  },
  {
    question: "Negara dengan kota London?",
    answers: [
      { text: "Inggris", correct: true },
      { text: "Amerika Serikat", correct: false },
      { text: "Kanada", correct: false },
      { text: "Australia", correct: false },
    ]
  },
  {
    question: "Siapa penulis 'Moby Dick'?",
    answers: [
      { text: "Herman Melville", correct: true },
      { text: "Mark Twain", correct: false },
      { text: "Charles Dickens", correct: false },
      { text: "Leo Tolstoy", correct: false },
    ]
  },
  {
    question: "Negara dengan patung Liberty?",
    answers: [
      { text: "Amerika Serikat", correct: true },
      { text: "Prancis", correct: false },
      { text: "Italia", correct: false },
      { text: "Kanada", correct: false },
    ]
  },
  {
    question: "Hewan terbesar di dunia?",
    answers: [
      { text: "Paus Biru", correct: true },
      { text: "Gajah", correct: false },
      { text: "Hiu Paus", correct: false },
      { text: "Rinocerous", correct: false },
    ]
  },
  {
    question: "Siapa penulis 'Don Quixote'?",
    answers: [
      { text: "Miguel de Cervantes", correct: true },
      { text: "William Shakespeare", correct: false },
      { text: "J.K. Rowling", correct: false },
      { text: "Leo Tolstoy", correct: false },
    ]
  },
  {
    question: "Benua yang dikenal sebagai Benua Amerika Selatan?",
    answers: [
      { text: "Amerika Selatan", correct: true },
      { text: "Amerika Utara", correct: false },
      { text: "Eropa", correct: false },
      { text: "Afrika", correct: false },
    ]
  },
  {
    question: "Negara terkenal dengan teh dan Big Ben?",
    answers: [
      { text: "Inggris", correct: true },
      { text: "Jepang", correct: false },
      { text: "India", correct: false },
      { text: "Australia", correct: false },
    ]
  },
  {
    question: "Hewan yang mengeluarkan tinta saat diserang?",
    answers: [
      { text: "Cumi-cumi", correct: true },
      { text: "Ikan", correct: false },
      { text: "Kepiting", correct: false },
      { text: "Udang", correct: false },
    ]
  },
  {
    question: "Siapa penulis 'The Hobbit'?",
    answers: [
      { text: "J.R.R. Tolkien", correct: true },
      { text: "C.S. Lewis", correct: false },
      { text: "George R.R. Martin", correct: false },
      { text: "J.K. Rowling", correct: false },
    ]
  },
  {
    question: "Negara dengan piramida di Giza?",
    answers: [
      { text: "Mesir", correct: true },
      { text: "Meksiko", correct: false },
      { text: "Peru", correct: false },
      { text: "India", correct: false },
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-button");
const nextBtn = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function resetState(){
  answerButton.innerHTML = "";
  nextBtn.style.display = "none";
}

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextBtn.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();

  let currentQuestion = questions[currentQuestionIndex];
  questionElement.innerHTML = (currentQuestionIndex + 1) + ". " + currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButton.appendChild(button);
    if(answer.correct){
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function selectAnswer(e){
  const selectBtn = e.target;
  const isCorrect = selectBtn.dataset.correct === "true";
  
  if(isCorrect){
    selectBtn.classList.add("correct");
    score++;
  } else {
    selectBtn.classList.add("incorrect");
  }

  Array.from(answerButton.children).forEach(button => {
    if(button.dataset.correct === "true"){
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  nextBtn.style.display = "block";
}

function showScore(){
  resetState();
  questionElement.innerHTML = `Score: ${score} / ${questions.length}`;
  nextBtn.innerHTML = "Play Again";
  nextBtn.style.display = "block";
}

function handleNextButton(){
  currentQuestionIndex++;
  if(currentQuestionIndex < questions.length){
    showQuestion();
  } else {
    showScore();
  }
}

nextBtn.addEventListener("click", ()=>{
  if(currentQuestionIndex < questions.length){
    handleNextButton();
  } else {
    startQuiz();
  }
})

startQuiz();