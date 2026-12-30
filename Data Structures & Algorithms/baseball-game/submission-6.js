class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        const scores = [];
        let res = 0;
        for (let i = 0; i < operations.length; i++) {
            if (operations[i] == '+') {
                const last1 = scores.pop();
                const last2 = scores.pop();
                const newScore = last1 + last2;
                scores.push(last2);
                scores.push(last1);
                scores.push(newScore);
                res += newScore;
            } else if (operations[i] == 'D') {
                const last = scores.pop();
                scores.push(last);
                scores.push(2 * last);
                res += 2 * last;
            } else if (operations[i] == 'C') {
                const last = scores.pop();
                res -= last;
            } else {
                const newScore = Number(operations[i]);
                scores.push(Number(newScore));
                res += Number(newScore);
            }

            console.log(`${i+1}th operation (${operations[i]}): `, scores, res);
        }
        return res;
    }
}
