class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let currentStreak = 0;
        let maxStreak = 0;
        for (let i = 0; i < nums.length; i++) {
            currentStreak = nums[i] === 1 ? currentStreak + 1 : 0;
            maxStreak = Math.max(maxStreak, currentStreak);
        }
        return maxStreak;
    }
}
