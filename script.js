document.addEventListener('DOMContentLoaded', () => {
    const documentUpload = document.getElementById('document-upload');
    const processDocBtn = document.getElementById('process-doc-btn');
    const processedContent = document.getElementById('processed-content');
    const extractedTextElement = document.getElementById('extracted-text');
    const assessmentGenerator = document.getElementById('assessment-generator');
    const generateQuizBtn = document.getElementById('generate-quiz-btn');
    const quizArea = document.getElementById('quiz-area');
    const submitQuizBtn = document.getElementById('submit-quiz-btn');
    const analyticsPanel = document.getElementById('analytics-panel');
    const recommendationsPanel = document.getElementById('ai-recommendations');
    const recommendationsList = document.getElementById('recommendations-list');

    let extractedDocumentText = '';
    const userScores = [];

    // Simulate Document Processing
    processDocBtn.addEventListener('click', () => {
        const file = documentUpload.files[0];
        if (!file) {
            alert('Please select a document file first.');
            return;
        }

        // Simulating text extraction from a file
        const reader = new FileReader();
        reader.onload = (e) => {
            extractedDocumentText = e.target.result;
            extractedTextElement.textContent = extractedDocumentText.substring(0, 500) + '...'; // Show snippet
            processedContent.classList.remove('hidden');
            assessmentGenerator.classList.remove('hidden');
        };
        reader.readAsText(file);
    });

    // Simulate Automated Assessment Generation
    generateQuizBtn.addEventListener('click', () => {
        if (!extractedDocumentText) {
            alert('Please process a document first.');
            return;
        }

        // Mock quiz generation based on the text
        const mockQuizQuestions = [
            {
                question: 'What is the main topic of the document?',
                options: ['History', 'Science', 'Programming', 'Unknown'],
                answer: 'Programming' // Placeholder
            },
            {
                question: 'What is HTML used for?',
                options: ['Styling', 'Behavior', 'Structure', 'Animation'],
                answer: 'Structure'
            },
            // More questions could be added here
        ];

        quizArea.innerHTML = ''; // Clear previous quiz
        mockQuizQuestions.forEach((q, index) => {
            const questionDiv = document.createElement('div');
            questionDiv.classList.add('quiz-question');
            questionDiv.innerHTML = `<p><strong>${index + 1}.</strong> ${q.question}</p>`;
            q.options.forEach(option => {
                const optionLabel = document.createElement('label');
                optionLabel.innerHTML = `<input type="radio" name="question-${index}" value="${option}"> ${option}`;
                questionDiv.appendChild(optionLabel);
            });
            quizArea.appendChild(questionDiv);
        });

        quizArea.classList.remove('hidden');
        submitQuizBtn.classList.remove('hidden');
    });

    // Simulate Quiz Submission and Analytics
    submitQuizBtn.addEventListener('click', () => {
        let score = 0;
        const allQuestions = document.querySelectorAll('.quiz-question');
        const correctAnswers = ['Programming', 'Structure']; // Corresponds to mockQuizQuestions

        allQuestions.forEach((q, index) => {
            const selectedOption = q.querySelector(`input[name="question-${index}"]:checked`);
            if (selectedOption && selectedOption.value === correctAnswers[index]) {
                score++;
            }
        });

        const percentage = (score / allQuestions.length) * 100;
        alert(`You scored ${score} out of ${allQuestions.length} (${percentage.toFixed(2)}%)!`);
        
        userScores.push({ score: percentage, date: new Date().toLocaleDateString() });

        updateAnalytics();
        generateRecommendations(percentage);

        analyticsPanel.classList.remove('hidden');
        recommendationsPanel.classList.remove('hidden');
    });

    // Update Analytics Chart
    function updateAnalytics() {
        const labels = userScores.map(s => s.date);
        const dataPoints = userScores.map(s => s.score);

        const ctx = document.getElementById('progress-chart').getContext('2d');
        if (window.myChart) {
            window.myChart.destroy();
        }
        window.myChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Quiz Scores (%)',
                    data: dataPoints,
                    borderColor: '#4db6ac',
                    backgroundColor: 'rgba(77, 182, 172, 0.2)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }

    // Simulate AI-Driven Recommendations
    function generateRecommendations(latestScore) {
        recommendationsList.innerHTML = '';
        const recommendationDiv = document.createElement('div');
        
        if (latestScore < 70) {
            recommendationDiv.innerHTML = '<p><strong>Recommendation:</strong> Based on your recent performance, consider reviewing the fundamental concepts of document structure and core terminology. Try generating another quiz to reinforce your learning.</p>';
        } else {
            recommendationDiv.innerHTML = '<p><strong>Recommendation:</strong> Great work! Your scores are high. Consider uploading a new document on a more advanced topic or diving deeper into the nuances of the last document.</p>';
        }
        recommendationsList.appendChild(recommendationDiv);
    }
});
