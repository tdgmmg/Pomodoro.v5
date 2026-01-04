import { timer } from './timer.js?v=4';
import { tasks } from './tasks.js?v=4';
import { supplies } from './supplies.js?v=4';
import { routines } from './routines.js?v=4';
import { sessions } from './sessions.js?v=4';
import { settings } from './settings.js';
import { audio } from './audio.js';
import { AUDIO_CONFIG } from './audio-config.js';

export const ui = {
    init() {
        console.log('UI Initializing...');
        this.cacheDOM();
        this.bindEvents();
        this.setupSubscriptions();
        this.populateAllRoutines();
        this.populateTodaysTasks();
        audio.init();

        // Initialize Audio Settings in UI
        this.updateAudioUISettings();

        // Check for suspended session
        if (sessions.hasSuspendedSession()) {
            this.dom.btnResume.style.display = 'inline-block';
            this.dom.sessionStatus.textContent = 'Suspended session available.';
        }

        // VISUAL DIAGNOSTIC
        window.timer = timer; // Expose for console debugging
        const diagId = timer._instanceId || 'MISSING';
        const diagDiv = document.createElement('div');
        diagDiv.id = 'diagnostic-id';
        diagDiv.style.cssText = 'font-size: 14px; color: red; margin-top: 50px; text-align: center; font-weight: bold;';
        diagDiv.innerHTML = `Diagnostic ID: ${diagId}`;
        document.body.appendChild(diagDiv);

        // Initial render
        const currentSettings = settings.getSettings();

        // Orchestrate Timer: Inject Callbacks (The Bridge)
        timer.setCallbacks({
            onTick: (time) => this.updateTimerDisplay(time),
            onComplete: () => {
                timer.complete(); // Ensure logic completes
                audio.playSound('timerComplete');
                // Could also trigger a browser notification here if we wanted
            },
            onStart: () => audio.playSound('timerStart'),
            onPause: () => audio.playSound('timerPause'),
            onReset: () => audio.playSound('timerReset'),
            onAlert: (key) => audio.playSound(key)
        });

        // Orchestrate Timer: Inject Configuration
        timer.init({
            durationMinutes: currentSettings.pomodoro, // Default start mode
            alerts: AUDIO_CONFIG.alerts
        });

        console.log('DIAGNOSTIC - UI Perspective:', {
            timer: timer._instanceId,
            tasks: tasks._instanceId,
            supplies: supplies._instanceId
        });
        console.log('DIAGNOSTIC - Sessions Perspective:', sessions.getModuleIds());

        if (timer._instanceId === sessions.getModuleIds().timer) {
            console.log('%c DIAGNOSTIC: Timer instance is SHARED (Correct)', 'color: green; font-weight: bold;');
        } else {
            console.error('DIAGNOSTIC: Timer instance is DUPLICATED (Error)');
        }

        this.updateTimerDisplay(timer.getState().timeRemaining);
        tasks.notify(); // Trigger initial tasks render
        supplies.notify(); // Trigger initial supplies render
    },

    cacheDOM() {
        this.dom = {
            timerDisplay: document.getElementById('timer-display'),
            btnStart: document.getElementById('btn-start'),
            btnPause: document.getElementById('btn-pause'),
            btnReset: document.getElementById('btn-reset'),
            btnEndSession: document.getElementById('btn-end-session'),
            btnModePomodoro: document.getElementById('btn-mode-pomodoro'),
            btnModeShort: document.getElementById('btn-mode-short'),
            btnModeLong: document.getElementById('btn-mode-long'),

            selectionArea: document.getElementById('routine-selection-area'),
            todaySelect: document.getElementById('today-select'),
            btnLoadToday: document.getElementById('btn-load-today'),
            routineSelect: document.getElementById('routine-select'),
            btnLoadRoutine: document.getElementById('btn-load-routine'),

            tasksList: document.getElementById('tasks-list'),
            tasksCompletedList: document.getElementById('tasks-completed-list'),
            inputTask: document.getElementById('input-task'),
            btnAddTask: document.getElementById('btn-add-task'),

            suppliesBox: document.getElementById('supplies-box'),
            suppliesList: document.getElementById('supplies-list'),
            suppliesCompletedList: document.getElementById('supplies-completed-list'),
            inputSupply: document.getElementById('input-supply'),
            btnAddSupply: document.getElementById('btn-add-supply'),

            btnSuspend: document.getElementById('btn-suspend'),
            btnResume: document.getElementById('btn-resume'),
            btnCompleteSession: document.getElementById('btn-complete-session'),
            sessionStatus: document.getElementById('session-status'),

            // Settings
            settingsToggle: document.getElementById('settings-toggle'),
            settingsPanel: document.getElementById('settings-panel'),
            volumeSlider: document.getElementById('volume-slider'),
            volumeValue: document.getElementById('volume-value'),
            btnToggleMute: document.getElementById('btn-toggle-mute'),
            btnSaveSettings: document.getElementById('btn-save-settings')
        };
    },

    bindEvents() {
        // Timer Controls
        this.dom.btnStart.addEventListener('click', () => {
            console.log('Click: Start');
            timer.start();
        });
        this.dom.btnPause.addEventListener('click', () => {
            console.log('Click: Pause');
            timer.pause();
        });
        this.dom.btnReset.addEventListener('click', () => {
            console.log('Click: Reset');
            timer.reset();
            this.setSelectionVisibility(true);
        });

        this.dom.btnEndSession.addEventListener('click', () => {
            console.log('Click: End Session (No confirm)');
            this.endSession(false);
            this.setSelectionVisibility(true);
        });

        this.dom.btnModePomodoro.addEventListener('click', () => {
            const s = settings.getSettings();
            timer.setMode('pomodoro', s.pomodoro);
        });
        this.dom.btnModeShort.addEventListener('click', () => {
            const s = settings.getSettings();
            timer.setMode('shortBreak', s.shortBreak);
        });
        this.dom.btnModeLong.addEventListener('click', () => {
            const s = settings.getSettings();
            timer.setMode('longBreak', s.longBreak);
        });

        // Routine Loading
        this.dom.btnLoadToday.addEventListener('click', () => {
            const routineId = this.dom.todaySelect.value;
            if (routineId) {
                routines.loadRoutine(routineId);
                this.setSelectionVisibility(false);
            }
        });

        this.dom.btnLoadRoutine.addEventListener('click', () => {
            const routineId = this.dom.routineSelect.value;
            if (routineId) {
                routines.loadRoutine(routineId);
                this.setSelectionVisibility(false);
            }
        });

        // Task Management
        this.dom.btnAddTask.addEventListener('click', () => {
            tasks.addTask(this.dom.inputTask.value);
            this.dom.inputTask.value = '';
        });

        // Supply Management
        this.dom.btnAddSupply.addEventListener('click', () => {
            supplies.addSupply(this.dom.inputSupply.value);
            this.dom.inputSupply.value = '';
        });

        // Session Management
        this.dom.btnSuspend.addEventListener('click', () => {
            console.log('Click: Suspend Session');
            const result = sessions.suspendSession();
            if (result.success) {
                this.dom.sessionStatus.textContent = 'Session saved! You can close the tab.';
                this.dom.btnResume.style.display = 'inline-block';
                this.setSelectionVisibility(true);
            } else {
                alert(result.error || 'Failed to suspend session.');
            }
        });

        this.dom.btnResume.addEventListener('click', () => {
            console.log('Click: Resume Session');
            if (sessions.resumeSession()) {
                this.dom.sessionStatus.textContent = 'Session resumed!';
                this.dom.btnResume.style.display = 'none';
                this.updateTimerDisplay(timer.getState().timeRemaining);
                this.setSelectionVisibility(false);
                timer.start();
            }
        });

        this.dom.btnCompleteSession.addEventListener('click', () => {
            console.log('Click: Dishes (No confirm)');
            this.endSession(true);
            this.setSelectionVisibility(true);
        });

        // Settings Events
        this.dom.settingsToggle.addEventListener('click', () => {
            const isVisible = this.dom.settingsPanel.style.display === 'block';
            this.dom.settingsPanel.style.display = isVisible ? 'none' : 'block';
        });

        this.dom.volumeSlider.addEventListener('input', () => {
            const val = this.dom.volumeSlider.value;
            this.dom.volumeValue.textContent = val;
            audio.setVolume(val / 100);
        });

        this.dom.btnToggleMute.addEventListener('click', () => {
            const currentlyMuted = audio.isMuted();
            audio.setMute(!currentlyMuted);
            this.updateAudioUISettings();
        });

        this.dom.btnSaveSettings.addEventListener('click', () => {
            this.dom.settingsPanel.style.display = 'none';
        });

        // Add sound triggers to existing buttons
        this.dom.btnLoadToday.addEventListener('click', () => audio.playSound('loadDailyTasks'));
        this.dom.btnLoadRoutine.addEventListener('click', () => audio.playSound('loadCleaningTasks'));
        this.dom.btnAddTask.addEventListener('click', () => audio.playSound('addTask'));
        this.dom.btnAddSupply.addEventListener('click', () => audio.playSound('addSupply'));
    },

    updateAudioUISettings() {
        const volume = audio.getVolume();
        const muted = audio.isMuted();

        this.dom.volumeSlider.value = volume * 100;
        this.dom.volumeValue.textContent = Math.round(volume * 100);
        this.dom.btnToggleMute.textContent = `Mute: ${muted ? 'On' : 'Off'}`;
        this.dom.btnToggleMute.style.backgroundColor = muted ? '#ff4444' : '#eee';
        this.dom.btnToggleMute.style.color = muted ? 'white' : 'black';
    },

    setupSubscriptions() {
        // Timer
        // Callbacks already set in init()
        // timer.setCallbacks(...) - Removed from here to keep init clean

        // Tasks
        tasks.onChange((list) => this.renderTasks(list));

        // Supplies
        supplies.onChange((list) => this.renderSupplies(list));
    },

    populateAllRoutines() {
        // Dropdown 1: All Routines (excluding daily)
        const list = routines.getRoutinesByFrequency && typeof routines.getRoutinesByFrequency === 'function'
            ? routines.getRoutinesByFrequency('weekly').concat(routines.getRoutinesByFrequency('monthly')).concat(routines.getRoutinesByFrequency('yearly'))
            : routines.getRoutines().filter(r => r.frequency !== 'daily'); // Fallback if frequency filter doesn't exist

        this.dom.routineSelect.innerHTML = '<option value="">-- Select Other Routine --</option>';
        list.forEach(r => {
            const opt = document.createElement('option');
            opt.value = r.id;
            // Use displayName for clean labels
            opt.textContent = r.displayName || r.name;
            this.dom.routineSelect.appendChild(opt);
        });
    },

    populateTodaysTasks() {
        // Dropdown 2: Today's Tasks (Daily + Today's Cleaning Task)
        const today = new Date();
        const todaysRoutines = routines.getRoutinesForDate ? routines.getRoutinesForDate(today) : [];

        this.dom.todaySelect.innerHTML = '<option value="">-- Select Today\'s Task --</option>';
        todaysRoutines.forEach(r => {
            const opt = document.createElement('option');
            opt.value = r.id;
            opt.textContent = r.displayName || r.name;
            this.dom.todaySelect.appendChild(opt);
        });
    },

    setSelectionVisibility(visible) {
        this.dom.selectionArea.style.display = visible ? 'block' : 'none';
        console.log(`Focus Mode: Selection Area ${visible ? 'Visible' : 'Hidden'}`);
    },

    updateTimerDisplay(seconds) {
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        this.dom.timerDisplay.textContent = `${m}:${s}`;
    },

    renderTasks(items) {
        // Clear both containers
        this.dom.tasksList.innerHTML = '';
        this.dom.tasksCompletedList.innerHTML = '';

        // Add Special "Supplies Collected" Toggle Item
        const toggleDiv = document.createElement('div');
        const toggleCb = document.createElement('input');
        toggleCb.type = 'checkbox';
        const isHidden = this.dom.suppliesBox.style.display === 'none';
        toggleCb.checked = isHidden;
        toggleCb.addEventListener('change', () => {
            if (toggleCb.checked) {
                this.dom.suppliesBox.style.display = 'none';
            } else {
                this.dom.suppliesBox.style.display = 'block';
            }
        });

        const toggleSpan = document.createElement('span');
        toggleSpan.textContent = "Supplies Collected";
        toggleSpan.style.fontWeight = "bold";

        toggleDiv.appendChild(toggleCb);
        toggleDiv.appendChild(toggleSpan);
        this.dom.tasksList.appendChild(toggleDiv);

        // Render tasks
        items.forEach(item => {
            const div = this.createItemElement(item, 'task');
            if (item.completed) {
                this.dom.tasksCompletedList.appendChild(div);
            } else {
                this.dom.tasksList.appendChild(div);
            }
        });
    },

    renderSupplies(items) {
        // Clear both containers
        this.dom.suppliesList.innerHTML = '';
        this.dom.suppliesCompletedList.innerHTML = '';

        // Render supplies
        items.forEach(item => {
            const div = this.createItemElement(item, 'supply');
            if (item.acquired) {
                this.dom.suppliesCompletedList.appendChild(div);
            } else {
                this.dom.suppliesList.appendChild(div);
            }
        });
    },

    createItemElement(item, type) {
        const div = document.createElement('div');
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = type === 'task' ? item.completed : item.acquired;

        cb.addEventListener('change', () => {
            if (type === 'task') {
                tasks.toggleTask(item.id);
                if (cb.checked) audio.playSound('checkTask');
            } else {
                supplies.toggleSupply(item.id);
                if (cb.checked) audio.playSound('checkSupply');
            }
        });

        const span = document.createElement('span');
        span.textContent = item.text;
        if (cb.checked) span.classList.add('completed');

        const del = document.createElement('button');
        del.textContent = 'x';
        del.style.marginLeft = '10px';
        del.addEventListener('click', () => {
            if (type === 'task') tasks.removeTask(item.id);
            else supplies.removeSupply(item.id);
        });

        div.appendChild(cb);
        div.appendChild(span);
        div.appendChild(del);

        return div;
    },

    endSession(completed) {
        timer.reset();

        // Reset UI state before clearing data so re-renders are correct
        this.dom.suppliesBox.style.display = 'block';

        tasks.clearTasks();
        supplies.clearSupplies();
        sessions.clearSession();

        this.dom.btnResume.style.display = 'none';

        if (completed) {
            this.dom.sessionStatus.textContent = "The dishes are done, man! Session Completed.";
        } else {
            this.dom.sessionStatus.textContent = "Session ended (Incomplete).";
        }

        // Clear status after 3 seconds
        setTimeout(() => {
            this.dom.sessionStatus.textContent = "";
        }, 3000);
    }
};
