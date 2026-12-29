class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {
        let validElements = nums.length;

        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === val) {
                validElements--;
                continue;
            }

            for (let j = 0; j < i; j++) {
                if (nums[j] === val) {
                    [nums[i], nums[j]] = [nums[j], nums[i]];
                    break;
                }
            }
        }

        return validElements
    }
}

