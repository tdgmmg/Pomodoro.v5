let tasksList = [];
let onChangeCallback = () => { };

export const tasks = {
    _instanceId: Math.random().toString(36).substr(2, 9),
    addTask(text) {
        if (!text.trim()) return;
        const task = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            text,
            completed: false
        };
        tasksList.push(task);
        this.notify();
    },

    removeTask(id) {
        tasksList = tasksList.filter(t => t.id !== id);
        this.notify();
    },

    toggleTask(id) {
        const task = tasksList.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.notify();
        }
    },

    getTasks() {
        return [...tasksList];
    },

    clearTasks() {
        tasksList = [];
        this.notify();
    },

    // For loading from routines or session resume
    setTasks(newTasks) {
        tasksList = [...newTasks];
        this.notify();
    },

    onChange(callback) {
        onChangeCallback = callback;
    },

    notify() {
        onChangeCallback(tasksList);
    }
};
