class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr) {
        let max = null;
        for (let i = 0; i < arr.length; i++) {
            if (!max || i >= max) {
                max = null;
                for (let j = i + 1; j < arr.length; j++) {
                    if (!max || arr[j] > arr[max]) {
                        max = j;
                    }
                }
            }
            arr[i] = arr[max];
        }
        arr[arr.length - 1] = -1;
        return arr;
    }
}
