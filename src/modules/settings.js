let _audioMuted = false;

export const settings = {
    getSettings() {
        try {
            const defaults = {
                pomodoro: 25,
                shortBreak: 5,
                longBreak: 15,
                audioVolume: 0.5
            };
            const stored = JSON.parse(localStorage.getItem('pomodoro_settings')) || {};
            return { ...defaults, ...stored };
        } catch (e) {
            console.error('Error reading settings:', e);
            return { pomodoro: 25, shortBreak: 5, longBreak: 15, audioVolume: 0.5 };
        }
    },
    updateSettings(newSettings) {
        try {
            const current = this.getSettings();
            const updated = { ...current, ...newSettings };
            localStorage.setItem('pomodoro_settings', JSON.stringify(updated));
            return updated;
        } catch (e) {
            console.error('Error saving settings:', e);
            return newSettings;
        }
    },
    // Audio Specific Helpers
    getAudioVolume() {
        return this.getSettings().audioVolume;
    },
    setAudioVolume(level) {
        return this.updateSettings({ audioVolume: level });
    },
    getAudioMuted() {
        return _audioMuted;
    },
    setAudioMuted(isMuted) {
        _audioMuted = isMuted;
    }
};
