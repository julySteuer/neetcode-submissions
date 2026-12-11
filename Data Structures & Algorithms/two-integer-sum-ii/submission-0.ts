class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers: number[], target: number): number[] {
        let leftPtr = 0;
        let rightPtr = numbers.length - 1;
        let res;
        while ((res = numbers[leftPtr] + numbers[rightPtr]) !== target) {
            if (res > target) {
                rightPtr--;
                continue;
            }
            leftPtr++;
        }
        return [leftPtr + 1, rightPtr + 1];
    }
}
