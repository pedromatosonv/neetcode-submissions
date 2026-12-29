class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let currentStreak = 0;
        let maxStreak = 0;
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === 1) {
                currentStreak++;
                if (currentStreak > maxStreak) maxStreak = currentStreak;
            } else {
                currentStreak = 0;
            }
        }
        return maxStreak;
    }
}
