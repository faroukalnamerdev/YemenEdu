// Adaptive Learning System
class AdaptiveLearning {
    constructor(studentId) {
        this.studentId = studentId;
        this.performance = JSON.parse(localStorage.getItem(`performance_${studentId}`)) || {};
        this.weaknesses = [];
        this.strengths = [];
    }

    recordAnswer(questionId, isCorrect, topic) {
        if (!this.performance[topic]) {
            this.performance[topic] = { correct: 0, total: 0 };
        }
        
        this.performance[topic].total++;
        if (isCorrect) {
            this.performance[topic].correct++;
        }
        
        this.analyzePerformance();
        this.save();
    }

    analyzePerformance() {
        this.weaknesses = [];
        this.strengths = [];
        
        Object.keys(this.performance).forEach(topic => {
            const data = this.performance[topic];
            const accuracy = data.correct / data.total;
            
            if (accuracy < 0.7) {
                this.weaknesses.push({
                    topic,
                    accuracy,
                    priority: 1 - accuracy
                });
            } else if (accuracy > 0.9) {
                this.strengths.push({
                    topic,
                    accuracy
                });
            }
        });
        
        // Sort weaknesses by priority
        this.weaknesses.sort((a, b) => b.priority - a.priority);
    }

    getPersonalizedPath() {
        return {
            reviewTopics: this.weaknesses.slice(0, 3),
            recommendedLessons: this.getRemedialContent(),
            nextSteps: this.weaknesses.length === 0 ? 'advance' : 'review'
        };
    }

    getRemedialContent() {
        return this.weaknesses.map(w => ({
            topic: w.topic,
            type: 'remedial',
            difficulty: 'easy',
            estimatedTime: 10 // minutes
        }));
    }

    shouldAdvance(currentTopic) {
        const data = this.performance[currentTopic];
        if (!data) return true;
        return data.correct / data.total >= 0.8;
    }

    save() {
        localStorage.setItem(`performance_${this.studentId}`, JSON.stringify(this.performance));
    }

    getReport() {
        return {
            strengths: this.strengths,
            weaknesses: this.weaknesses,
            overallAccuracy: this.calculateOverallAccuracy(),
            recommendations: this.generateRecommendations()
        };
    }

    calculateOverallAccuracy() {
        let totalCorrect = 0;
        let totalQuestions = 0;
        
        Object.values(this.performance).forEach(data => {
            totalCorrect += data.correct;
            totalQuestions += data.total;
        });
        
        return totalQuestions > 0 ? (totalCorrect / totalQuestions * 100).toFixed(1) : 0;
    }

    generateRecommendations() {
        return this.weaknesses.slice(0, 3).map(w => ({
            topic: w.topic,
            action: 'مراجعة وتمارين إضافية',
            priority: w.priority > 0.5 ? 'عالي' : 'متوسط'
        }));
    }
}

// Initialize
const adaptiveLearning = new AdaptiveLearning('student_1');

// Export
if (typeof module !== 'undefined') {
    module.exports = AdaptiveLearning;
}