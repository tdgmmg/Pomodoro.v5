import { AUDIO_CONFIG } from './audio-config.js';
import { settings } from './settings.js';

let _sounds = {};
let _volume = AUDIO_CONFIG.defaults.volume;
let _muted = AUDIO_CONFIG.defaults.muted;
let _currentSound = null;
let _stopTimeout = null;

export const audio = {
    init() {
        console.log('Audio Engine initializing...');

        // Load initial settings
        const currentSettings = settings.getSettings();
        _volume = currentSettings.audioVolume !== undefined ? currentSettings.audioVolume : AUDIO_CONFIG.defaults.volume;
        _muted = settings.getAudioMuted(); // Plan says mute resets to false, handled by settings.js

        // Preload sounds
        for (const [key, path] of Object.entries(AUDIO_CONFIG.sounds)) {
            const sound = new Audio(path);
            sound.volume = _volume;

            // Cleanup on end
            sound.addEventListener('ended', () => {
                if (_currentSound === sound) {
                    this._clearCurrentStatus();
                }
            });

            _sounds[key] = sound;
        }
    },

    playSound(soundKey) {
        if (_muted) return;

        const sound = _sounds[soundKey];
        if (sound) {
            // 1. Stop current sound if any
            this.stopAll();

            // 2. Play new sound
            _currentSound = sound;
            sound.currentTime = 0;
            sound.play()
                .then(() => {
                    // 3. Set 3-second auto-stop
                    _stopTimeout = setTimeout(() => {
                        this.stopAll();
                    }, 3000);
                })
                .catch(e => {
                    console.warn(`Audio playback failed for ${soundKey}:`, e);
                    this._clearCurrentStatus();
                });
        } else {
            console.warn(`Sound key not found: ${soundKey}`);
        }
    },

    stopAll() {
        if (_currentSound) {
            _currentSound.pause();
            _currentSound.currentTime = 0;
        }
        this._clearCurrentStatus();
    },

    _clearCurrentStatus() {
        if (_stopTimeout) {
            clearTimeout(_stopTimeout);
            _stopTimeout = null;
        }
        _currentSound = null;
    },

    setVolume(level) {
        _volume = Math.max(0, Math.min(1, level));
        for (const sound of Object.values(_sounds)) {
            sound.volume = _volume;
        }
        settings.setAudioVolume(_volume);
    },

    setMute(isMuted) {
        _muted = isMuted;
        settings.setAudioMuted(_muted);
    },

    getVolume() {
        return _volume;
    },

    isMuted() {
        return _muted;
    }
};
