class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = [];
        const hashMap = { ")": "(", "]": "[", "}": "{" };
    
        for (let i = 0; i < s.length; i++) {
            if (s[i] in hashMap) {
                if (stack[stack.length - 1] === hashMap[s[i]]) {
                    stack.pop();
                } else {
                    return false;
                }
            } else {
                stack.push(s[i]);     
            }
        }

        return stack.length === 0;
    }
}
