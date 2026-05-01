import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Heart, Timer } from 'lucide-react';
import QuestionCard from '../components/QuestionCard'; 
import QuizResult from '../components/QuizResult'; 

const Avaliacao = () => {
  const navigate = useNavigate();

  const questoes = [
    {
      id: 1,
      pergunta: "Qual o principal objetivo da reserva de emergência?",
      opcoes: [
        { id: 'a', text: "Investir em ações de alto risco" },
        { id: 'b', text: "Cobrir despesas imprevistas" },
        { id: 'c', text: "Comprar bens de luxo" },
        { id: 'd', text: "Viajar nas férias" }
      ],
      correta: 'b'
    },
    {
      id: 2,
      pergunta: "Quanto tempo de despesas mensais você deve guardar?",
      opcoes: [
        { id: 'a', text: "3 a 6 meses" },
        { id: 'b', text: "1 a 2 meses" },
        { id: 'c', text: "12 a 24 meses" },
        { id: 'd', text: "Não precisa guardar" }
      ],
      correta: 'a'
    },
    {
      id: 3,
      pergunta: "Onde é mais indicado guardar a reserva de emergência?",
      opcoes: [
        { id: 'a', text: "Em investimentos de alto risco" },
        { id: 'b', text: "Em aplicações com alta liquidez e baixo risco" },
        { id: 'c', text: "Em criptomoedas voláteis" },
        { id: 'd', text: "Em compras parceladas" }
      ],
      correta: 'b'
    },
    {
      id: 4,
      pergunta: "Quando começar uma reserva de emergência?",
      opcoes: [
        { id: 'a', text: "Depois de ficar rico" },
        { id: 'b', text: "O quanto antes" },
        { id: 'c', text: "Só na aposentadoria" },
        { id: 'd', text: "Nunca" }
      ],
      correta: 'b'
    },
    {
      id: 5,
      pergunta: "Qual desses NÃO é um imprevisto?",
      opcoes: [
        { id: 'a', text: "Doença" },
        { id: 'b', text: "Desemprego" },
        { id: 'c', text: "Conta inesperada" },
        { id: 'd', text: "Viagem planejada" }
      ],
      correta: 'd'
    }
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(19);
  const [correctCount, setCorrectCount] = useState(0); // Nova contagem
  const [showResult, setShowResult] = useState(false); // Novo estado

  useEffect(() => {
    if (timeLeft > 0 && !isAnswered && !showResult) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, isAnswered, showResult]);

  const handleConfirmar = () => {
    setIsAnswered(true);
    if (selectedOption === questoes[currentStep].correta) {
      setCorrectCount(prev => prev + 1); // Aumenta acertos
    } else {
      setLives(prev => prev - 1); // Diminui vidas
    }
  };

  const handleProxima = () => {
    if (currentStep < questoes.length - 1) {
      setCurrentStep(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setTimeLeft(19);
    } else {
      setShowResult(true); // Fim do quiz
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setLives(3);
    setCorrectCount(0);
    setShowResult(false);
    setTimeLeft(19);
  };

  return (
    <div className="min-h-screen bg-[#e5e5e5] flex flex-col font-sans transition-colors duration-500">
      {/* HEADER DINÂMICO */}
      <header className="bg-gradient-to-r from-[#86a687] to-[#5ab2ac] px-4 py-6 flex items-center sticky top-0 z-50 shadow-md">
        <button onClick={() => navigate(-1)} className="text-white"><ChevronLeft size={28} /></button>
        <h1 className="flex-1 text-center text-lg font-black text-white mr-7 tracking-tight">
          {showResult ? "Resultado do Quiz" : "Avaliação Final"}
        </h1>
      </header>

      {/* RENDERIZAÇÃO CONDICIONAL */}
      {!showResult ? (
        <div className="flex-1 flex flex-col items-center px-6 py-8">
          <div className="flex justify-between w-full max-w-md mb-8 items-center px-2">
            <div className="flex gap-1.5">
              {[1, 2, 3].map((h) => (
                <Heart key={h} size={26} fill={h <= lives ? "#ff4b4b" : "#d1d8df"} className={h <= lives ? "text-[#ff4b4b]" : "text-[#d1d8df]"} />
              ))}
            </div>
            <div className="bg-white px-4 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
              <Timer size={18} className="text-gray-400" />
              <span className="text-sm font-black text-[#1a2b3c]">{timeLeft}s</span>
            </div>
          </div>

          <QuestionCard 
            questao={questoes[currentStep]}
            currentStep={currentStep}
            totalQuestoes={questoes.length}
            selectedOption={selectedOption}
            onSelectOption={setSelectedOption}
            isAnswered={isAnswered}
          />

          <div className="w-full max-w-md mt-6">
            {!isAnswered ? (
              <button disabled={!selectedOption} onClick={handleConfirmar} className={`w-full py-4 rounded-2xl font-black uppercase transition-all ${selectedOption ? 'bg-[#599e8a] text-white shadow-lg' : 'bg-[#d1d8df] text-gray-400'}`}>Confirmar Resposta</button>
            ) : (
              <button onClick={handleProxima} className="w-full bg-gradient-to-r from-[#86a687] to-[#5ab2ac] text-white py-4 rounded-2xl font-black uppercase shadow-lg">
                {currentStep < questoes.length - 1 ? 'Próxima Questão' : 'Ver Resultado'}
              </button>
            )}
          </div>
        </div>
      ) : (
        <QuizResult 
          score={correctCount} 
          total={questoes.length} 
          lives={lives} 
          onRefazer={handleReset} 
        />
      )}
    </div>
  );
};

export default Avaliacao;