import { timer } from './timer.js?v=4';
import { tasks } from './tasks.js?v=4';
import { supplies } from './supplies.js?v=4';

const SESSION_KEY = 'pomodoro_active_session';

export const sessions = {
    getModuleIds() {
        return {
            timer: timer._instanceId,
            tasks: tasks._instanceId,
            supplies: supplies._instanceId
        };
    },
    suspendSession() {
        try {
            timer.pause(); // Ensure timer stops when suspending
            const state = {
                timestamp: Date.now(),
                timer: timer.getState(),
                tasks: tasks.getTasks(),
                supplies: supplies.getSupplies()
            };

            localStorage.setItem(SESSION_KEY, JSON.stringify(state));
            console.log('Session suspended');
            return { success: true };
        } catch (e) {
            console.error('Failed to suspend session:', e);
            return {
                success: false,
                error: 'STORAGE_ERROR'
            };
        }
    },

    resumeSession() {
        const json = localStorage.getItem(SESSION_KEY);
        if (!json) return false;

        try {
            const state = JSON.parse(json);

            // Restore specific module states
            if (state.timer) timer.loadState(state.timer);
            if (state.tasks) tasks.setTasks(state.tasks);
            if (state.supplies) supplies.setSupplies(state.supplies);

            console.log('Session resumed');
            return true;
        } catch (e) {
            console.error('Failed to resume session', e);
            return false;
        }
    },

    hasSuspendedSession() {
        return !!localStorage.getItem(SESSION_KEY);
    },

    clearSession() {
        localStorage.removeItem(SESSION_KEY);
    }
};
