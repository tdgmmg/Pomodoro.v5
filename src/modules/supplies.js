let suppliesList = [];
let onChangeCallback = () => { };

export const supplies = {
    _instanceId: Math.random().toString(36).substr(2, 9),
    addSupply(text) {
        if (!text.trim()) return;
        const item = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            text,
            acquired: false
        };
        suppliesList.push(item);
        this.notify();
    },

    removeSupply(id) {
        suppliesList = suppliesList.filter(s => s.id !== id);
        this.notify();
    },

    toggleSupply(id) {
        const item = suppliesList.find(s => s.id === id);
        if (item) {
            item.acquired = !item.acquired;
            this.notify();
        }
    },

    getSupplies() {
        return [...suppliesList];
    },

    clearSupplies() {
        suppliesList = [];
        this.notify();
    },

    setSupplies(newSupplies) {
        suppliesList = [...newSupplies];
        this.notify();
    },

    onChange(callback) {
        onChangeCallback = callback;
    },

    notify() {
        onChangeCallback(suppliesList);
    }
};
