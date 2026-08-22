// Gamification System
class GamificationSystem {
    constructor() {
        this.points = parseInt(localStorage.getItem('points')) || 0;
        this.badges = JSON.parse(localStorage.getItem('badges')) || [];
        this.level = parseInt(localStorage.getItem('level')) || 1;
        this.streak = parseInt(localStorage.getItem('streak')) || 0;
        this.lastLogin = localStorage.getItem('lastLogin') || null;
    }

    addPoints(amount, reason = '') {
        this.points += amount;
        this.save();
        this.checkLevelUp();
        this.showNotification(`+${amount} نقطة`, reason);
        return this.points;
    }

    awardBadge(badge) {
        if (!this.badges.find(b => b.id === badge.id)) {
            this.badges.push(badge);
            this.save();
            this.showBadgeCelebration(badge);
            return true;
        }
        return false;
    }

    checkLevelUp() {
        const thresholds = [0, 100, 250, 500, 1000, 2000];
        const newLevel = thresholds.findIndex(t => this.points < t);
        
        if (newLevel > this.level) {
            this.level = newLevel;
            this.save();
            this.showLevelUpCelebration();
        }
    }

    updateStreak() {
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        
        if (this.lastLogin === yesterday) {
            this.streak++;
        } else if (this.lastLogin !== today) {
            this.streak = 1;
        }
        
        this.lastLogin = today;
        this.save();
        
        if (this.streak === 7) {
            this.awardBadge({
                id: 'week-streak',
                name: 'سلسلة الأسبوع',
                icon: '🔥',
                description: '7 أيام متتالية من التعلم'
            });
        }
    }

    save() {
        localStorage.setItem('points', this.points);
        localStorage.setItem('badges', JSON.stringify(this.badges));
        localStorage.setItem('level', this.level);
        localStorage.setItem('streak', this.streak);
        localStorage.setItem('lastLogin', this.lastLogin);
    }

    showNotification(title, message) {
        // Implementation for toast notification
        console.log(`📢 ${title}: ${message}`);
    }

    showBadgeCelebration(badge) {
        console.log(` شارة جديدة: ${badge.name}`);
    }

    showLevelUpCelebration() {
        console.log(`🎉 ترقية للمستوى ${this.level}!`);
    }

    getStats() {
        return {
            points: this.points,
            badges: this.badges.length,
            level: this.level,
            streak: this.streak
        };
    }
}

// Initialize
const gamification = new GamificationSystem();

// Export for use in other files
if (typeof module !== 'undefined') {
    module.exports = GamificationSystem;
}