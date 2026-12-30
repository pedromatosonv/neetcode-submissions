class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = [];
        // Só o símbolo mais recente a ser aberto pode ser fechado
        for (let i = 0; i < s.length; i++) {
            const char = s[i];
            if (char == "(" || char == "[" || char == "{") {
                stack.push(char);
                continue;
            }

            if (char == ")") {
                if (stack[stack.length - 1] === "(") {
                    stack.pop();
                } else {
                    return false;
                }
            }

            if (char == "]") {
                if (stack[stack.length - 1] === "[") {
                    stack.pop();
                } else {
                    return false;
                }
            }

            if (char == "}") {
                if (stack[stack.length - 1] === "{") {
                    stack.pop();
                } else {
                    return false;
                }
            }
        }

        return stack.length === 0;
    }
}
