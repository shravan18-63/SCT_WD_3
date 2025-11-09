
        const quizQuestions = [
            {
                id: 1,
                type: 'single', 
                question: 'In modern front-end development, which design paradigm emphasizes immutability and component-based structure?',
                options: ['MVC (Model-View-Controller)', 'Functional Programming (FP)', 'OOP (Object-Oriented Programming)', 'Procedural Design'],
                correctAnswer: 'Functional Programming (FP)',
                feedback: "Correct! Functional Programming principles, especially immutability, are cornerstones of modern frameworks like React and Vue.",
                difficulty: 'Medium'
            },
            {
                id: 2,
                type: 'multi', 
                question: 'Which of the following HTTP methods are typically considered idempotent (multiple identical requests have the same effect as a single one)?',
                options: ['GET', 'POST', 'PUT', 'DELETE'],
                correctAnswer: ['GET', 'PUT', 'DELETE'],
                feedback: "Excellent! While POST creates new resources (not idempotent), GET, PUT (updating fully), and DELETE are idempotent.",
                difficulty: 'Hard'
            },
            {
                id: 3,
                type: 'fill', 
                question: 'What is the standard name for the main file used by Tailwind CSS to define custom configurations (case sensitive, excluding extension)?',
                correctAnswer: 'tailwind.config',
                feedback: "Spot on! The standard configuration file is named tailwind.config.js or tailwind.config.ts.",
                difficulty: 'Easy'
            },
            {
                id: 4,
                type: 'single',
                question: 'Which CSS unit is relative to the font-size of the root element (html)?',
                options: ['em', 'px', 'rem', 'vw'],
                correctAnswer: 'rem',
                feedback: "That's right! 'rem' (root em) is crucial for scalable, accessible typography.",
                difficulty: 'Medium'
            },
            {
                id: 5,
                type: 'multi',
                question: 'Which of the following are valid array iteration methods in JavaScript (ES6+)?',
                options: ['map()', 'filter()', 'cycle()', 'reduce()'],
                correctAnswer: ['map()', 'filter()', 'reduce()'],
                feedback: "Great job! map, filter, and reduce are essential higher-order array methods.",
                difficulty: 'Medium'
            }
        ];

        // --- State Management ---
        let currentQuestionIndex = 0;
        let userResponses = [];
        let score = 0;
        let isFeedbackMode = false;

        // --- DOM Elements ---
        const quizContent = document.getElementById('quiz-content');
        const submitButton = document.getElementById('submit-button');
        const progressBar = document.getElementById('progress-bar');
        const progressText = document.getElementById('progress-text');
        const feedbackArea = document.getElementById('feedback-area');
        const aiFeedbackText = document.getElementById('ai-feedback-text');
        const aiConfidenceScore = document.getElementById('ai-confidence-score');

        // --- Utility Functions ---

        const updateProgressBar = () => {
            const total = quizQuestions.length;
            const current = currentQuestionIndex;
            const percentage = (current / total) * 100;
            progressBar.style.width = `${percentage}%`;
            progressText.textContent = `Question ${Math.min(current + 1, total)} of ${total}`;
        };

        const enableSubmitButton = (enabled) => {
            submitButton.disabled = !enabled;
            if (enabled) {
                submitButton.classList.remove('opacity-50', 'cursor-not-allowed');
            } else {
                submitButton.classList.add('opacity-50', 'cursor-not-allowed');
            }
        };

        // --- Rendering Functions ---

        const renderOptions = (question) => {
            if (question.type === 'single' || question.type === 'multi') {
                const inputType = question.type === 'single' ? 'radio' : 'checkbox';
                const name = `q_${question.id}`;

                return question.options.map((option, index) => `
                    <div class="mb-3 transition duration-150 ease-in-out">
                        <input type="${inputType}" id="${name}_${index}" name="${name}" value="${option}" class="hidden peer" onchange="handleSelectionChange('${inputType}')">
                        <label for="${name}_${index}" class="option-label block w-full p-4 rounded-lg text-slate-200 border-2 transition duration-200 text-left">
                            ${option}
                        </label>
                    </div>
                `).join('');
            } 
            
            if (question.type === 'fill') {
                return `
                    <input type="text" id="fill_input" placeholder="Type your answer here..." 
                           class="w-full p-4 rounded-lg bg-primary-dark border-2 border-slate-700 focus:border-accent-purple focus:ring-accent-purple text-lg text-white transition duration-300"
                           oninput="handleSelectionChange('text')"
                    >
                `;
            }
        };

        const renderQuestion = (index) => {
            isFeedbackMode = false;
            feedbackArea.classList.add('hidden');

            const questionData = quizQuestions[index];
            if (!questionData) {
                showResults();
                return;
            }

            // Update button text and state
            submitButton.textContent = 'Submit Answer';
            enableSubmitButton(false);
            
            const contentHTML = `
                <div class="question-transition">
                    <h2 class="text-2xl md:text-3xl font-bold mb-6 text-white leading-snug">
                        <span class="text-accent-teal font-mono">${index + 1}.</span> ${questionData.question}
                    </h2>
                    <div id="options-area" class="space-y-4">
                        ${renderOptions(questionData)}
                    </div>
                </div>
            `;
            quizContent.innerHTML = contentHTML;
            updateProgressBar();
        };

        // --- Interaction Handlers ---

        window.handleSelectionChange = (type) => {
            let enabled = false;
            if (type === 'radio') {
                enabled = document.querySelector('input[type="radio"]:checked') !== null;
            } else if (type === 'checkbox') {
                enabled = document.querySelectorAll('input[type="checkbox"]:checked').length > 0;
            } else if (type === 'text') {
                enabled = document.getElementById('fill_input').value.trim().length > 0;
            }
            enableSubmitButton(enabled);
        };

        const collectUserAnswer = (question) => {
            let userAnswer = null;

            if (question.type === 'single') {
                const checked = document.querySelector(`input[name="q_${question.id}"]:checked`);
                userAnswer = checked ? checked.value : null;
            } else if (question.type === 'multi') {
                userAnswer = Array.from(document.querySelectorAll(`input[name="q_${question.id}"]:checked`)).map(cb => cb.value);
            } else if (question.type === 'fill') {
                userAnswer = document.getElementById('fill_input').value.trim();
            }
            return userAnswer;
        };

        const checkAnswer = (question, userAnswer) => {
            let isCorrect = false;

            if (question.type === 'single' || question.type === 'fill') {
                // Case-insensitive check for fill-in-the-blank and single select
                isCorrect = String(userAnswer).toLowerCase() === String(question.correctAnswer).toLowerCase();
            } else if (question.type === 'multi') {
                const userSet = new Set(userAnswer);
                const correctSet = new Set(question.correctAnswer);
                
                // Must have the same number of elements and all elements must match
                isCorrect = userSet.size === correctSet.size && 
                            [...userSet].every(val => correctSet.has(val));
            }

            return isCorrect;
        };

        // --- AI Feature: Instant Feedback & Confidence Scoring (Simulated) ---

        const calculateConfidence = (question, userAnswer, isCorrect) => {
            // Simulated calculation based on correctness and question difficulty
            const difficultyMap = { 'Easy': 0.8, 'Medium': 1.0, 'Hard': 1.2 };
            const baseConfidence = difficultyMap[question.difficulty] || 1.0;
            let scoreValue;

            if (isCorrect) {
                // High confidence for correct answers
                scoreValue = Math.min(99, 75 + Math.floor(Math.random() * 20)); 
            } else {
                // Determine 'closeness' for incorrect answers
                let similarity = 0; 
                if (question.type === 'multi' && userAnswer.length > 0) {
                    const matched = userAnswer.filter(ans => question.correctAnswer.includes(ans)).length;
                    similarity = matched / question.correctAnswer.length;
                }
                
                // Score depends on similarity + base difficulty adjustment
                scoreValue = Math.floor(30 + (similarity * 40) + (Math.random() * 10));
            }
            
            return Math.min(100, Math.round(scoreValue * baseConfidence));
        };
        
        const showFeedback = (question, userAnswer, isCorrect) => {
            isFeedbackMode = true;
            enableSubmitButton(true);
            submitButton.textContent = 'Next Question →';
            
            const confidenceScore = calculateConfidence(question, userAnswer, isCorrect);
            
            // Set styles based on correctness
            if (isCorrect) {
                feedbackArea.classList.remove('border-red-500');
                feedbackArea.classList.add('border-accent-teal');
                aiFeedbackText.innerHTML = `<span class="text-accent-teal font-bold">Analysis: Correct!</span> ${question.feedback}`;
            } else {
                feedbackArea.classList.remove('border-accent-teal');
                feedbackArea.classList.add('border-red-500');
                aiFeedbackText.innerHTML = `<span class="text-red-500 font-bold">Analysis: Incorrect.</span> <span class="text-slate-400">The correct principle:</span> ${question.feedback}`;
            }
            
            aiConfidenceScore.textContent = `AI Confidence Score for this response: ${confidenceScore}% (Difficulty: ${question.difficulty})`;
            
            // Highlight the correct answer(s) and disable inputs
            const inputs = document.querySelectorAll('#options-area input');
            inputs.forEach(input => {
                input.disabled = true;
                const label = document.querySelector(`label[for="${input.id}"]`);

                if (question.type === 'fill') {
                     // For fill-in, just show the feedback logic
                     const fillInput = document.getElementById('fill_input');
                     fillInput.value = isCorrect ? fillInput.value : question.correctAnswer;
                     fillInput.classList.add(isCorrect ? 'bg-green-900/50' : 'bg-red-900/50');
                     return;
                }

                // For selection types:
                const isCorrectOption = (Array.isArray(question.correctAnswer) ? question.correctAnswer.includes(input.value) : input.value === question.correctAnswer);

                if (isCorrectOption) {
                    label.classList.add('bg-green-700', 'border-green-500', 'font-bold');
                    label.classList.remove('hover:bg-slate-700');
                } else if (input.checked && !isCorrectOption) {
                    // Wrong selection made by user
                    label.classList.add('bg-red-700', 'border-red-500');
                    label.classList.remove('hover:bg-slate-700');
                }
            });

            // Show the area
            feedbackArea.classList.remove('hidden');
        };

        // --- Submission Logic ---

        const handleSubmit = () => {
            if (isFeedbackMode) {
                // Move to the next question
                currentQuestionIndex++;
                renderQuestion(currentQuestionIndex);
                return;
            }

            const currentQuestion = quizQuestions[currentQuestionIndex];
            const userAnswer = collectUserAnswer(currentQuestion);

            if (userAnswer === null || (Array.isArray(userAnswer) && userAnswer.length === 0) || (typeof userAnswer === 'string' && userAnswer === '')) {
                alert('Please provide an answer before submitting.');
                return;
            }

            const isCorrect = checkAnswer(currentQuestion, userAnswer);
            
            // Update score immediately
            if (isCorrect) {
                score++;
            }
            
            userResponses.push({
                questionId: currentQuestion.id,
                answer: userAnswer,
                isCorrect: isCorrect
            });

            // Trigger AI Feedback (Simulated)
            showFeedback(currentQuestion, userAnswer, isCorrect);
        };
        
        submitButton.addEventListener('click', handleSubmit);

        // --- Result Display ---

        const showResults = () => {
            const percentage = ((score / quizQuestions.length) * 100).toFixed(1);
            
            let resultMessage;
            let resultColor;
            
            if (percentage >= 80) {
                resultMessage = "Expert Level Mastery! Exceptional performance.";
                resultColor = "text-accent-teal";
            } else if (percentage >= 50) {
                resultMessage = "Solid Performance! You have a strong foundation.";
                resultColor = "text-yellow-400";
            } else {
                resultMessage = "Keep Learning! Opportunities for growth detected.";
                resultColor = "text-red-500";
            }

            quizContent.innerHTML = `
                <div class="text-center py-10 score-display">
                    <h2 class="text-4xl font-bold mb-4 text-white">Quiz Completed!</h2>
                    
                    <div class="my-8">
                        <p class="text-6xl font-mono ${resultColor} font-extrabold mb-2">
                            ${percentage}%
                        </p>
                        <p class="text-2xl font-semibold mb-6 ${resultColor}">
                            ${resultMessage}
                        </p>
                    </div>

                    <div class="bg-primary-dark p-6 rounded-xl inline-block shadow-lg border border-slate-700">
                         <p class="text-lg text-slate-300">Total Questions: <span class="font-bold text-accent-teal">${quizQuestions.length}</span></p>
                         <p class="text-lg text-slate-300">Correct Answers: <span class="font-bold text-accent-teal">${score}</span></p>
                    </div>
                   
                    <p class="mt-8 text-slate-400 text-sm">Thank you for taking the Premier AI Challenge.</p>
                </div>
            `;
            
            // Replace submit area with restart button
            document.getElementById('action-area').classList.add('justify-center');
            document.getElementById('action-area').innerHTML = `
                <button onclick="window.location.reload()" class="gradient-button text-white font-semibold py-3 px-8 rounded-lg shadow-md transition duration-300">
                    Restart Quiz
                </button>
            `;
            
            document.getElementById('progress-text').textContent = 'Results Calculated';
            progressBar.style.width = '100%';
            feedbackArea.classList.add('hidden');
        };


        // --- Initialization ---
        document.addEventListener('DOMContentLoaded', () => {
            if (quizQuestions.length > 0) {
                renderQuestion(currentQuestionIndex);
            } else {
                quizContent.innerHTML = '<p class="text-center text-red-500">No questions loaded. Please check configuration.</p>';
            }
        });

    