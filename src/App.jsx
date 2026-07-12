import React, { useState, useEffect } from "react";

//Data Soal
const QUIZ_DATA = [
  {
    id: 1,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj6g9yO_R7vN7mmF1yExQQ_Z2oWSGPsRazBBmMqWbKrg&s=10",
    clues: [
      "Sekolah Elite",
      "White Room",
      "Gw Banget😎"
    ],
    answer: "ayanokouji kiyotaka",
  },
  {
    id: 2,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7OFIlbmB3BKEuCT6NDaIdqBXJaRfMOfBssfszL4vvFw&s=10",
    clues: [
      "Racun Nikah",
      "Cwk",
      "Kesayangan KITA semua"
    ],
    answer: "mei kinosaki",
  },
  {
    id: 3,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPdtsW5X64cNaiM4i-adudUwdQnMjAb90K-yAwH815SA&s",
    clues: [
      "Mulai dari 0",
      "Anak Tangga",
      "MC"
    ],
    answer: "natsuki subaru",
  },
  {
    id: 4,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8QmBqJQ1eR0T_FHmTONE4UEGxP2plfSoOS5s2z-PLDA&s=10",
    clues: [
      "Rental Pacar",
      "Best Romens OAT",
      "Kesayangan Author"
    ],
    answer: "ichinose chizuru",
  },
  {
    id: 5,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkZziVgjfoxOJRe5D97Qcqb0C2jkghpc7A4OHatQgbWA&s",
    clues: [
      "Jiujitsu Kaisen",
      "IF, COULD, MAY",
      "Sukuna Favorite"
    ],
    answer: "fushiguro megumi",
  }, 
  {
    id: 6,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZKnStqnxetDTNzS41flgsJhwFDt_nQglVppJzFNzS9g&s=10",
    clues: [
      "Steins;Gate",
      "Main Heroine",
      "Lab Member 004"
    ],
    answer: "makise kurisu",
  },
  {
    id: 7,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkiPmPbmgDenmUJQUR5TfJS_TkAjuaRFjvD8sVoU85eQ&s=10",
    clues: [
      "BahteraMalam",
      "Apple Pie🥧",
      "Angel with a gun"
    ],
    answer: "exusiai",
  },
  {
    id: 8,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5b5YXly8ef6YE_q3P6Nsxm9Imve5wHuaH4FXOqYevsQ&s=10",
    clues: [
      "Overload",
      "8th floor guardian",
      "korban"
    ],
    answer: "victim",
  },
  {
    id: 9,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCfMvofMVjx410ZvAPUFhbdV9K4srYoBvnlCclfN3q7w&s=10",
    clues: [
      "A Place Further Than The Universe",
      "MC",
      "🥚"
    ],
    answer: "mari tamaki",
  },
  {
    id: 10,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVKfoYSHqj8Ox26vBqOo36QgrZG7pZOEh346-SwHc3-w&s",
    clues: [
      "Cerita",
      "2nd Arc🐌",
      "失礼、噛みました😝"
    ],
    answer: "mayoi hachikuji",
  }
];

//Kartu Soal
function QuizCard({ data, onAnswerSubmit, feedback }) {
  const [input, setInput] = useState("");
  const [openedClues, setOpenedClues] = useState(0);

  // Reset jumlah clue setiap kali soal berganti nomor
  useEffect(() => {
    setOpenedClues(0);
  }, [data.id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    // Kirim jawaban beserta jumlah clue yang dibuka ke komponen utama
    onAnswerSubmit(input, openedClues);
    setInput(""); 
  };

  const handleNextClue = () => {
    if (openedClues < 3) {
      setOpenedClues((prev) => prev + 1);
    }
  };

  return (
    <div style={styles.card}>
      <img src={data.imageUrl} alt="Tebak Gambar" style={styles.image} />
      
      <div style={styles.clueSection}>
        {openedClues > 0 && (
          <div style={styles.clueBox}>
            {data.clues.slice(0, openedClues).map((clue, index) => (
              <p key={index} style={styles.clueText}>
                💡 <strong>Clue {index + 1}</strong>: {clue}
              </p>
            ))}
          </div>
        )}

        <button 
          onClick={handleNextClue}
          disabled={openedClues >= 3}
          style={{
            ...styles.clueButton,
            backgroundColor: openedClues < 3 ? "#f39c12" : "#7f8c8d",
            cursor: openedClues < 3 ? "pointer" : "not-allowed"
          }}
        >
          {openedClues < 3 ? `🔓 Need Clue? (${openedClues}/3)` : "🔒 No More Clue"}
        </button>
      </div>
      
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Answer Here..."
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Guess</button>
      </form>

      {feedback && (
        <p style={{ ...styles.feedback, color: feedback.isCorrect ? "#2ecc71" : "#e74c3c" }}>
          {feedback.message}
        </p>
      )}
    </div>
  );
}

// Komponen Utama (Main App & Logika Pengurangan Skor)
export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuiz = QUIZ_DATA[currentIndex];

  // Menerima parameter tambahan berupa 'clueUsed' dari kartu tebakan
    const handleAnswerSubmit = (userAnswer, clueUsed) => {
    // 1. Bersihkan input user dan jawaban asli dari spasi berlebih, lalu ubah ke huruf kecil
    const cleanUserAnswer = userAnswer.toLowerCase().trim();
    const cleanCorrectAnswer = currentQuiz.answer.toLowerCase().trim();
    
    // 2. Pecah jawaban asli menjadi array kata
    const nameParts = cleanCorrectAnswer.split(" ");
    const answerParts = cleanUserAnswer.split(" ");
    const reversedNameString = answerParts.toReversed().join(" ");    
    
    // 3. Cek apakah ketikan user persis sama dengan nama lengkap, atau cocok utuh dengan salah satu nama
    const isCorrect = 
      cleanUserAnswer === cleanCorrectAnswer || 
      nameParts.includes(cleanUserAnswer) || 
      cleanCorrectAnswer === reversedNameString;     

    if (isCorrect) {
      const pointsEarned = 10 - (clueUsed * 2);
      setScore((prev) => prev + pointsEarned); 
      setFeedback({ 
        isCorrect: true, 
        message: `🎉 Correct 🎉 (+${pointsEarned} Poin)` 
      });
    } else {
      setFeedback({ 
        isCorrect: false, 
        message: `❌ Wrong! Answer: ${currentQuiz.answer}` 
      });
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentIndex < QUIZ_DATA.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        setIsFinished(true);
      }
    }, 2000);
  };



  const restartQuiz = () => {
    setCurrentIndex(0);
    setScore(0);
    setFeedback(null);
    setIsFinished(false);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Guess The Character</h1>
      
      {!isFinished ? (
        <div>
          <div style={styles.scoreBoard}>
            <span>Char: {currentIndex + 1} / {QUIZ_DATA.length}</span>
            <span>Score: {score}</span>
          </div>
          <QuizCard 
            data={currentQuiz} 
            onAnswerSubmit={handleAnswerSubmit} 
            feedback={feedback} 
          />
        </div>
      ) : (
        <div style={styles.card}>
          <h2>Finished! 🏁</h2>
          <p style={styles.finalScore}>Total Score: <strong>{score}</strong></p>
          <button onClick={restartQuiz} style={styles.button}>Play Again?</button>
        </div>
      )}
    </div>
  );
}

//Gaya Tampilan (CSS-in-JS)
const styles = {
  container: { 
    fontFamily: "'Segoe UI', Roboto, sans-serif", 
    maxWidth: "450px", 
    margin: "40px auto", 
    padding: "20px", 
    textAlign: "center", 
    backgroundColor: "#0f172a", 
    borderRadius: "16px", 
    boxShadow: "0 8px 24px rgba(0,0,0,0.1)" 
  },
  title: { 
    color: "#f8fafc", 
    marginBottom: "20px", 
    fontSize: "28px" 
  },
  scoreBoard: { 
    display: "flex", 
    justifyContent: "space-between", 
    fontWeight: "bold", 
    marginBottom: "15px", 
    color: "#94a3b8" 
  },
  card: { 
    backgroundColor: "#1e293b", 
    padding: "24px", 
    borderRadius: "12px", 
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)" 
  },
  image: { 
    width: "100%", 
    height: "230px", 
    objectFit: "contain", 
    borderRadius: "8px",
    backgroundColor: "#334155" 
  },
  clueSection: { 
    margin: "20px 0" 
  },
  clueBox: { 
    textAlign: "left", 
    backgroundColor: "#334155", 
    padding: "12px", borderRadius: "8px", 
    marginBottom: "12px", 
    borderLeft: "4px solid #f59e0b" 
  },
  clueText: { 
    fontSize: "14px", 
    margin: "6px 0", 
    color: "#f8fafc" 
  },
  clueButton: { 
    padding: "8px 16px", 
    border: "none", 
    color: "#fff", 
    borderRadius: "20px", 
    fontSize: "13px", 
    fontWeight: "bold", 
    transition: "0.2s" 
  },
  form: { 
    display: "flex", 
    gap: "10px", 
    marginTop: "15px" 
  },
  input: { 
    flex: 1, 
    padding: "12px", 
    border: "2px solid #475569", 
    backgroundColor: "#0f1824",
    color: "#f8fafc",
    borderRadius: "8px", 
    fontSize: "16px", 
    outline: "none" 
  },
  button: { 
    padding: "12px 20px", 
    border: "none", 
    backgroundColor: "#4f46e5", 
    color: "#fff", 
    borderRadius: "8px", 
    fontSize: "16px", 
    cursor: "pointer", 
    fontWeight: "bold" 
  },
  feedback: { 
    fontWeight: "bold", 
    marginTop: "15px", 
    fontSize: "18px" 
  },
  finalScore: { 
    fontSize: "22px", 
    margin: "20px 0" 
  }
};
