class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let counter = 0;
        let maxStreak = 0;
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === 1) {
                counter++;
                if (counter > maxStreak) maxStreak = counter;
            } else {
                counter = 0;
            }
        }
        return maxStreak;
    }
}
