export const AUDIO_CONFIG = {
    sounds: {
        timerStart: 'src/assets/sounds/ClockworkShort.mp3',
        timerPause: 'src/assets/sounds/I Need the Top.mp3',
        timerReset: 'src/assets/sounds/Time - Riff Raff Clip.mp3',
        timerComplete: 'src/assets/sounds/Nine To Five MaxWin.mp3',
        alert15: 'src/assets/sounds/beck12.mp3',
        alert10: 'src/assets/sounds/audio1.mp3',
        alert5: 'src/assets/sounds/audio5.mp3',
        alert2: 'src/assets/sounds/audio2.mp3',
        addTask: 'src/assets/sounds/SnoopSampleSound.mp3',
        checkTask: 'src/assets/sounds/Your Competitors.mp3',
        addSupply: 'src/assets/sounds/NIN.PIggy.mp3',
        checkSupply: 'src/assets/sounds/MArcRebGetoutofbed.mp3',
        loadDailyTasks: 'src/assets/sounds/Sweatiershop Song.mp3',
        loadCleaningTasks: 'src/assets/sounds/AllTasksComplete.mp4'
    },
    alerts: [
        { time: 900, key: 'alert15' }, // 15 min
        { time: 600, key: 'alert10' }, // 10 min
        { time: 300, key: 'alert5' },  // 5 min
        { time: 120, key: 'alert2' }   // 2 min
    ],
    defaults: {
        volume: 0.5,
        muted: false
    }
};
