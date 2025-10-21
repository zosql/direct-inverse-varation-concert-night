import React, { useState } from 'react';
import { Car, Music, Star, Trophy, CheckCircle, XCircle, ArrowRight } from 'lucide-react';

const RoadTripGame = () => {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [totalStars, setTotalStars] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [completedChapters, setCompletedChapters] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);

  const chapters = [
    {
      title: "Chapter 0: The Plan",
      subtitle: "Spot Direct vs Inverse",
      hint: "Direct: y = kx; Inverse: xy = k. First ask what's fixed (budget, distance, total work).",
      questions: [
        { q: "Biscuit packs vs total cost", a: "direct", type: "choice", stars: 1 },
        { q: "Fuel amount vs distance at fixed mileage", a: "direct", type: "choice", stars: 1 },
        { q: "Number of helpers vs time to load the same 24 bags (same pace)", a: "inverse", type: "choice", stars: 1 },
        { q: "Devices on one hotspot vs average per-device speed (total bandwidth fixed)", a: "inverse", type: "choice", stars: 1 },
        { q: "Car speed vs time to finish a fixed route", a: "inverse", type: "choice", stars: 1 },
        { q: "Hotel nights vs total cost at a fixed nightly rate", a: "direct", type: "choice", stars: 1 }
      ]
    },
    {
      title: "Chapter 1: Shopping Day",
      subtitle: "Unit rate → scale up",
      hint: "Find per-1, then multiply or divide.",
      questions: [
        { q: "One bottle of juice is ₹25. Cost of 6 bottles = ₹___", a: "150", type: "number", stars: 2 },
        { q: "5 snack packs weigh 7.5 kg. Weight of 12 packs = ___ kg", a: "18", type: "number", stars: 2 },
        { q: "12 km needs 1 L petrol. With 9 L you can go ___ km", a: "108", type: "number", stars: 2 },
        { q: "A 5 m plastic sheet roll costs ₹150. Price for 8 m = ₹___", a: "240", type: "number", stars: 2 },
        { q: "Three power banks cost ₹3,600. Cost of 5 = ₹___", a: "6000", type: "number", stars: 2 }
      ]
    },
    {
      title: "Chapter 2: Packing Up",
      subtitle: "Fixed totals → inverse",
      hint: "Fixed total ⇒ product stays constant (people×time, share×people). Use xy = k.",
      questions: [
        { q: "The boot is 240 L and shared equally by 4 people. Litres per person = ___", a: "60", type: "number", stars: 2 },
        { q: "If 3 people pack together, it takes 60 min to load the same luggage. Time if 5 people help = ___ min", a: "36", type: "number", stars: 2 },
        { q: "₹1,200 snack budget split among 4 → ₹___ each", a: "300", type: "number", stars: 2 },
        { q: "₹1,200 snack budget split among 6 → ₹___ each", a: "200", type: "number", stars: 2 },
        { q: "A hotspot has 24 GB for the trip. 6 devices → ___ GB each", a: "4", type: "number", stars: 2 }
      ]
    },
    {
      title: "Chapter 3: Drive Begins",
      subtitle: "Speed–Time–Distance",
      hint: "For fixed distance, time ∝ 1/speed (inverse). Speed = distance/time.",
      questions: [
        { q: "180 km at 60 km/h takes ___ h", a: "3", type: "number", stars: 2 },
        { q: "180 km at 90 km/h takes ___ h", a: "2", type: "number", stars: 2 },
        { q: "Mileage is 14 km/L. Distance on 10 L = ___ km", a: "140", type: "number", stars: 2 },
        { q: "Tank capacity 40 L. Range at 14 km/L = ___ km", a: "560", type: "number", stars: 2 }
      ]
    },
    {
      title: "Chapter 4: Roadside Stop",
      subtitle: "Arrow logic",
      hint: "Choose time as target. People inverse to time; output direct to time.",
      questions: [
        { q: "Six people clean the car in 30 min. Time with 4 people = ___ min", a: "45", type: "number", stars: 3 },
        { q: "Five people pack 300 bottles in 2 h. Time with 8 people at same pace = ___ h", a: "1.25", type: "number", alt: ["1.25", "1 1/4", "5/4"], stars: 3 },
        { q: "Stretching one at a time: 3 people take 10 min each. Total for 5 people = ___ min", a: "50", type: "number", stars: 3 },
        { q: "With 2 tyre pumps, inflation time is 15 min. With 3 pumps, time = ___ min", a: "10", type: "number", stars: 3 }
      ]
    },
    {
      title: "Chapter 5: Campfire Change",
      subtitle: "Mid-change, two-phase",
      hint: "Convert to total units (person-days, total photos, driving-hours). Phase 1: compute used. Phase 2: finish with the new rate.",
      questions: [
        { q: "Food planned for 240 people for 4 days. After Day 1, 40 people leave. How many more days will it last?", a: "3.6", type: "number", alt: ["3.6", "3 3/5"], stars: 4 },
        { q: "You planned 500 photos at 100 photos/hour. After 3 hours you have 200 photos. You have 2 hours left. New photos-per-hour needed to finish = ___", a: "150", type: "number", stars: 4 },
        { q: "Your family planned to drive 6 hours per day for 4 days (24 hours total). After 2 days you have driven 12 hours. From now on you will drive 5 hours per day. From this point, how many more days will it take to finish the remaining driving?", a: "2.4", type: "number", alt: ["2.4", "12/5"], stars: 4 }
      ]
    },
    {
      title: "Chapter 6: Final Leg — Teamwork",
      subtitle: "Combined rates",
      hint: "Rate = 1/time. Together rates add; outlets subtract. For two-phase, find work done in phase 1, then finish at the new rate.",
      questions: [
        { q: "A can clean a tent in 20 min, B in 30 min. Time together = ___ min", a: "12", type: "number", stars: 4 },
        { q: "A and B together finish a job in 12 days. A alone takes 18 days. B alone takes ___ days", a: "36", type: "number", stars: 4 },
        { q: "Rest-stop water drum: Hose A fills in 12 min, Hose B in 16 min, a small leak empties a full drum in 48 min. Time to fill if all act together = ___ min", a: "8", type: "number", stars: 4 },
        { q: "Car wash: each identical hose can wash the car in 24 min. You use 3 hoses together for 5 min, then continue with 2 hoses of the same rate. Time to finish the wash = ___ min", a: "9.5", type: "number", alt: ["9.5", "9 1/2", "19/2"], stars: 4 }
      ]
    },
    {
      title: "Final Boss: Concert Night",
      subtitle: "Ultimate Challenge!",
      hint: "Use all your skills - arrow method, combined rates, and multi-phase problems!",
      questions: [
        { q: "Eight parking attendants across 4 entry lanes can park 320 cars in 40 min. With 6 lanes and 10 attendants, time to park 480 cars = ___ min", a: "32", type: "number", stars: 5 },
        { q: "Two gates: Gate A clears crowd in 50 min alone, Gate B in 75 min alone. Both start together. To finish in exactly 60 min total, close Gate A after ___ minutes", a: "10", type: "number", stars: 5 },
        { q: "2,400 T-shirts in stock. With 6 stalls, would sell out in 6 hours. After 2 hours, you open 2 more stalls (8 total). Total hours from start to sell out = ___", a: "5", type: "number", stars: 5 },
        { q: "12 security lines, each clears 45 people/min. 6,600 people need to enter in 20 minutes. Minimum lines that must stay open = ___", a: "8", type: "number", stars: 5 }
      ]
    }
  ];

  const handleAnswer = () => {
    const chapter = chapters[currentChapter];
    const question = chapter.questions[currentQuestion];
    const correctAnswer = question.a.toLowerCase();
    const userInput = userAnswer.trim().toLowerCase();
    
    let isCorrect = false;
    if (question.type === "choice") {
      isCorrect = userInput === correctAnswer;
    } else {
      if (question.alt) {
        isCorrect = question.alt.includes(userInput) || userInput === correctAnswer;
      } else {
        isCorrect = userInput === correctAnswer;
      }
    }

    if (isCorrect) {
      const starsEarned = question.stars;
      setScore(score + 1);
      setTotalStars(totalStars + starsEarned);
      setFeedback({ type: 'success', message: `Correct! +${starsEarned} star${starsEarned > 1 ? 's' : ''} ⭐` });
    } else {
      setFeedback({ type: 'error', message: `Not quite! The answer is: ${question.a}` });
    }
  };

  const nextQuestion = () => {
    const chapter = chapters[currentChapter];
    
    if (currentQuestion < chapter.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setUserAnswer('');
      setFeedback(null);
      setShowHint(false);
    } else {
      if (!completedChapters.includes(currentChapter)) {
        setCompletedChapters([...completedChapters, currentChapter]);
      }
      
      // Check if this is the final boss completion
      if (currentChapter === chapters.length - 1) {
        setShowConfetti(true);
      } else {
        setCurrentChapter(currentChapter + 1);
        setCurrentQuestion(0);
        setUserAnswer('');
        setFeedback(null);
        setShowHint(false);
      }
    }
  };

  const selectChapter = (index) => {
    setCurrentChapter(index);
    setCurrentQuestion(0);
    setUserAnswer('');
    setFeedback(null);
    setShowHint(false);
  };

  const currentChapterData = chapters[currentChapter];
  const currentQ = currentChapterData.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / currentChapterData.questions.length) * 100;

  // Confetti effect
  const Confetti = () => {
    const pieces = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 3 + Math.random() * 2
    }));

    return (
      <div className="fixed inset-0 pointer-events-none z-50">
        {pieces.map(piece => (
          <div
            key={piece.id}
            className="absolute w-3 h-3 animate-fall"
            style={{
              left: `${piece.left}%`,
              top: '-10px',
              backgroundColor: ['#fbbf24', '#f59e0b', '#ec4899', '#8b5cf6', '#3b82f6'][Math.floor(Math.random() * 5)],
              animationDelay: `${piece.delay}s`,
              animationDuration: `${piece.duration}s`
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4">
      {showConfetti && <Confetti />}
      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-fall {
          animation: fall linear forwards;
        }
      `}</style>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 mb-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <Car className="w-8 h-8" />
              <h1 className="text-3xl font-bold">The Great Family Road Trip</h1>
            </div>
            <Music className="w-8 h-8 animate-pulse" />
          </div>
          <p className="text-lg">Goal: Reach Concert Night 600 km away!</p>
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
              <span className="font-bold">{totalStars} Stars</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-orange-300" />
              <span className="font-bold">{score} Correct</span>
            </div>
          </div>
        </div>

        {/* Chapter Selection */}
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 mb-6">
          <h2 className="text-white font-bold mb-3">Select Chapter:</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {chapters.map((ch, idx) => (
              <button
                key={idx}
                onClick={() => selectChapter(idx)}
                className={`p-3 rounded-lg text-left transition-all ${
                  currentChapter === idx
                    ? 'bg-white text-purple-900 font-bold'
                    : 'bg-white/20 text-white hover:bg-white/30'
                } ${completedChapters.includes(idx) ? 'border-2 border-green-400' : ''}`}
              >
                <div className="text-sm">{ch.title}</div>
                <div className="text-xs opacity-80">{ch.subtitle}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-lg shadow-2xl p-8">
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-bold text-purple-900">{currentChapterData.title}</h2>
              <span className="text-sm text-gray-600">
                Question {currentQuestion + 1} of {currentChapterData.questions.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="mb-6">
            <p className="text-lg text-gray-800 mb-4">{currentQ.q}</p>
            
            {currentQ.type === "choice" ? (
              <div className="flex gap-4">
                <button
                  onClick={() => setUserAnswer('direct')}
                  className={`flex-1 p-4 rounded-lg border-2 transition-all ${
                    userAnswer === 'direct'
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-300 hover:border-purple-300'
                  }`}
                >
                  Direct
                </button>
                <button
                  onClick={() => setUserAnswer('inverse')}
                  className={`flex-1 p-4 rounded-lg border-2 transition-all ${
                    userAnswer === 'inverse'
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-300 hover:border-purple-300'
                  }`}
                >
                  Inverse
                </button>
              </div>
            ) : (
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !feedback && handleAnswer()}
                placeholder="Enter your answer..."
                className="w-full p-4 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-lg"
              />
            )}
          </div>

          {/* Hint Section */}
          <div className="mb-6">
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-purple-600 hover:text-purple-800 underline text-sm"
            >
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </button>
            {showHint && (
              <div className="mt-2 p-4 bg-purple-50 rounded-lg border border-purple-200">
                <p className="text-sm text-purple-900">{currentChapterData.hint}</p>
              </div>
            )}
          </div>

          {/* Feedback */}
          {feedback && (
            <div
              className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
                feedback.type === 'success'
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle className="w-6 h-6 text-green-600" />
              ) : (
                <XCircle className="w-6 h-6 text-red-600" />
              )}
              <p className={feedback.type === 'success' ? 'text-green-800' : 'text-red-800'}>
                {feedback.message}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4">
            {!feedback ? (
              <button
                onClick={handleAnswer}
                disabled={!userAnswer}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-bold hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Check Answer
              </button>
            ) : (
              <button
                onClick={nextQuestion}
                className="flex-1 bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-lg font-bold hover:from-green-700 hover:to-teal-700 transition-all flex items-center justify-center gap-2"
              >
                {currentQuestion < currentChapterData.questions.length - 1
                  ? 'Next Question'
                  : currentChapter < chapters.length - 1
                  ? 'Next Chapter'
                  : 'Finish Game'}
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Completion Message */}
        {showConfetti && (
          <div className="mt-6 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 rounded-lg p-8 text-center shadow-2xl animate-pulse">
            <Trophy className="w-20 h-20 mx-auto mb-4 text-white" />
            <h2 className="text-4xl font-bold text-white mb-3">
              🎉 Concert Night Reached! 🎉
            </h2>
            <p className="text-white text-2xl mb-4">
              Total Stars: {totalStars} ⭐ | Score: {score} correct
            </p>
            <div className="text-white text-xl space-y-2 mt-6">
              <p className="font-semibold">🎸 You've made it to the concert! 🎸</p>
              <p className="text-lg">Have an amazing time and enjoy the show! 🎵</p>
              <p className="text-lg">Rock on! 🤘</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RoadTripGame;
