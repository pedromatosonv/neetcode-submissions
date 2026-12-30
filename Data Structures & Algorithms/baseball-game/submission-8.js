class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        const scores = new Stack();
        let res = 0;
        for (let i = 0; i < operations.length; i++) {
            if (operations[i] == '+') {
                // const last1 = scores.pop();
                // const last2 = scores.pop();
                // const newScore = last1 + last2;
                // scores.push(last2);
                // scores.push(last1);
                // scores.push(newScore);
                // res += newScore;

                let top = scores.pop();
                let newVal = top + scores.peek();
                scores.push(top);
                scores.push(newVal);
                res += newVal;

            } else if (operations[i] == 'D') {
                const top = scores.peek();
                scores.push(2 * top);
                res += 2 * top;
            } else if (operations[i] == 'C') {
                res -= scores.pop();
            } else {
                scores.push(Number(operations[i]));
                res += scores.peek();
            }
        }
        return res;
    }
}

class Stack {
    #values = [];

    push(val) {
        this.#values.push(val);
    }

    peek() {
        return this.#values[this.#values.length - 1] ?? null;
    }

    pop(val) {
        return this.#values.pop();
    }
}