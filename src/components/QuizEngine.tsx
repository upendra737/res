import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { quizQuestions } from '../data/quizData';
import { CheckCircle2, XCircle, ChevronRight, RotateCcw, AlertTriangle } from 'lucide-react';

export const QuizEngine: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [userAnswers, setUserAnswers] = useState<{questionId: number, isCorrect: boolean}[]>([]);

  const currentQuestion = quizQuestions[currentQuestionIndex];

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleNext = () => {
    if (selectedOption === null) return;
    
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    if (isCorrect) setScore(prev => prev + 1);
    
    setUserAnswers(prev => [...prev, { questionId: currentQuestion.id, isCorrect }]);
    
    if (currentQuestionIndex + 1 < quizQuestions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setIsAnswered(true);
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
    setUserAnswers([]);
  };

  if (showResults) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto py-12 px-4 text-center"
      >
        <div className="bg-white rounded-3xl p-12 shadow-xl border border-slate-100">
          <Award className="w-20 h-20 text-blue-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Quiz Complete!</h2>
          <p className="text-slate-500 mb-8">You've mastered the respiratory system challenges.</p>
          
          <div className="grid grid-cols-2 gap-6 mb-12">
            <div className="bg-blue-50 p-6 rounded-2xl">
              <p className="text-sm text-blue-600 font-semibold mb-1 uppercase tracking-wider">Score</p>
              <p className="text-4xl font-black text-blue-900">{score} / {quizQuestions.length}</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl">
              <p className="text-sm text-slate-600 font-semibold mb-1 uppercase tracking-wider">Accuracy</p>
              <p className="text-4xl font-black text-slate-900">{Math.round((score / quizQuestions.length) * 100)}%</p>
            </div>
          </div>
          
          <button 
            onClick={resetQuiz}
            className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-lg"
          >
            <RotateCcw size={20} />
            Try Again
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Advanced Respiratory Quiz</h2>
          <p className="text-slate-500">Question {currentQuestionIndex + 1} of {quizQuestions.length}</p>
        </div>
        <div className="w-48 h-3 bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-blue-500"
            animate={{ width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 min-h-[500px] flex flex-col"
        >
          <div className="mb-8">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-4">
              {currentQuestion.category}
            </span>
            <h3 className="text-xl font-semibold text-slate-800 leading-relaxed">
              {currentQuestion.text}
            </h3>
          </div>

          <div className="space-y-4 mb-8">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionSelect(index)}
                disabled={isAnswered}
                className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between ${
                  isAnswered 
                    ? index === currentQuestion.correctAnswer
                      ? 'border-green-500 bg-green-50 text-green-900'
                      : index === selectedOption
                        ? 'border-red-500 bg-red-50 text-red-900'
                        : 'border-slate-100 bg-white opacity-50'
                    : selectedOption === index
                      ? 'border-blue-500 bg-blue-50 text-blue-900 ring-4 ring-blue-50'
                      : 'border-slate-100 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                    isAnswered && index === currentQuestion.correctAnswer
                      ? 'bg-green-500 text-white'
                      : isAnswered && index === selectedOption
                        ? 'bg-red-500 text-white'
                        : selectedOption === index
                          ? 'bg-blue-500 text-white'
                          : 'bg-slate-100 text-slate-500'
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="font-medium">{option}</span>
                </div>
                {isAnswered && index === currentQuestion.correctAnswer && <CheckCircle2 className="text-green-500 shrink-0" size={24} />}
                {isAnswered && index === selectedOption && index !== currentQuestion.correctAnswer && <XCircle className="text-red-500 shrink-0" size={24} />}
              </button>
            ))}
          </div>

          {isAnswered && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-200"
            >
              <div className="flex items-center gap-2 mb-2 text-slate-900 font-bold">
                <AlertTriangle size={18} className="text-amber-500" />
                Rationale
              </div>
              <p className="text-slate-600 text-sm italic leading-relaxed">
                {currentQuestion.rationale}
              </p>
            </motion.div>
          )}

          <div className="mt-auto pt-4 flex justify-end">
            {!isAnswered ? (
              <button
                onClick={handleSubmit}
                disabled={selectedOption === null}
                className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 flex items-center gap-2 shadow-lg shadow-blue-500/20"
              >
                {currentQuestionIndex + 1 === quizQuestions.length ? 'See Results' : 'Next Question'}
                <ChevronRight size={20} />
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const Award: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);
