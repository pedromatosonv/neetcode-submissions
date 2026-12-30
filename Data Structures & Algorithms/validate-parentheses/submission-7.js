class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = [];
        const hashMap = { ")": "(", "]": "[", "}": "{" };
    
        for (let i = 0; i < s.length; i++) {
            if (s[i] == "(" || s[i] == "[" || s[i] == "{") {
                stack.push(s[i]);
                continue;
            }

            if (s[i] in hashMap && stack[stack.length - 1] !== hashMap[s[i]]) {
                return false;
            }

            stack.pop();          
        }

        return stack.length === 0;
    }
}
