class MinStack {
    #stack = [];
    #prefixStack = [];

    constructor() {}

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.#stack.push(val);

        if (!this.#prefixStack.length) {
            this.#prefixStack.push(val);
        } else {
            if (this.#prefixStack[this.#prefixStack.length - 1] < val) {
                this.#prefixStack.push(this.#prefixStack[this.#prefixStack.length - 1]);
            } else {
                this.#prefixStack.push(val);
            }
        }
    }

    /**
     * @return {void}
     */
    pop() {
        this.#stack.pop();
        this.#prefixStack.pop();
    }

    /**
     * @return {number}
     */
    top() {
        return this.#stack[this.#stack.length - 1];
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.#prefixStack[this.#prefixStack.length - 1];
    }
}
