class MinStack {
    #stack = [];
    #minVal = null;

    constructor() {}

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.#stack.push(val);
        this.#minVal = this.#minVal === null ? val : Math.min(this.#minVal, val);
    }

    /**
     * @return {void}
     */
    pop() {
        const popped = this.#stack.pop();
        if (popped == this.#minVal) this.#recomputeMinVal();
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
        return this.#minVal;
    }

    #recomputeMinVal() {
        let min = null;
        for (const item of this.#stack) {
            if (min === null || min > item) {
                min = item;
            }
        }
        this.#minVal = min;
    }
}
