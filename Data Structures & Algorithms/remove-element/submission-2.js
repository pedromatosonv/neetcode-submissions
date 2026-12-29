class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {
        const validNums = [];

        for (let i = 0; i < nums.length; i++) {
            if (nums[i] !== val) validNums.push(nums[i]);
        }

        for (let i = 0; i < validNums.length; i++) {
            nums[i] = validNums[i];
        }

        return validNums.length;
    }
}
