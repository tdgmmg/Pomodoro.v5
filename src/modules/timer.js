

let intervalId = null;
let timeRemaining = 0;
let isRunning = false;
let mode = 'pomodoro'; // 'pomodoro', 'shortBreak', 'longBreak'
let playedAlerts = new Set();

const timer = {
    _instanceId: Math.random().toString(36).substr(2, 9),
    // Callbacks container
    events: {
        onTick: () => { },
        onComplete: () => { },
        onStart: () => { },
        onPause: () => { },
        onReset: () => { },
        onAlert: (key) => { }
    },

    // Config
    alertConfig: [], // Array of { time: number, key: string }

    start() {
        if (isRunning) return;
        isRunning = true;
        this.events.onStart();

        // Simple 1-second interval
        intervalId = setInterval(() => {
            if (timeRemaining > 0) {
                timeRemaining--;
                this.checkAlerts();
                this.events.onTick(timeRemaining);
            } else {
                this.complete();
            }
        }, 1000);
    },

    pause() {
        if (!isRunning) return;
        clearInterval(intervalId);
        isRunning = false;
        intervalId = null;
        this.events.onPause();
    },

    reset() {
        this.pause();
        this.initDuration();
        playedAlerts.clear();
        this.events.onTick(timeRemaining);
        this.events.onReset();
    },

    checkAlerts() {
        if (!this.alertConfig || this.alertConfig.length === 0) return;

        this.alertConfig.forEach(alert => {
            if (timeRemaining === alert.time && !playedAlerts.has(alert.key)) {
                this.events.onAlert(alert.key);
                playedAlerts.add(alert.key);
            }
        });
    },

    setMode(newMode, durationMinutes) {
        mode = newMode;
        // If duration is provided, use it. Otherwise rely on previous behavior (which was implicit)
        // For pure logic, we must be explicit. 
        if (typeof durationMinutes === 'number') {
            this.setDuration(durationMinutes);
        } else {
            // Fallback default if not provided (though orchestrator should provide it)
            this.setDuration(25);
        }
    },

    // Internal helper, now assumes duration is set via setDuration or init
    initDuration() {
        timeRemaining = this._targetDuration;
    },

    // New Public API to set initial state including duration
    init(options = {}) {
        if (options.durationMinutes) {
            this._targetDuration = options.durationMinutes * 60;
            timeRemaining = this._targetDuration;
        }
        if (options.alerts) {
            this.alertConfig = options.alerts;
        }
    },

    // Replaces the old initDuration logic by storing state
    _targetDuration: 25 * 60,

    setDuration(minutes) {
        this.pause();
        this._targetDuration = minutes * 60;
        timeRemaining = this._targetDuration; // Reset to full duration
        playedAlerts.clear();
        this.events.onTick(timeRemaining);
    },

    complete() {
        this.pause();
        this.events.onComplete();
    },

    setCallbacks(callbacks) {
        this.events = { ...this.events, ...callbacks };
    },

    getState() {
        return {
            timeRemaining,
            isRunning,
            mode
        };
    },

    // Hydrate state (for session resume)
    loadState(savedState) {
        timeRemaining = savedState.timeRemaining;
        mode = savedState.mode;
        // If savedState has targetDuration, restore it, otherwise guess from remaining? 
        // Better to just handle the immediate state.
        isRunning = false; // Always load paused
        playedAlerts.clear();
        this.events.onTick(timeRemaining);
    }
};

export { timer };
