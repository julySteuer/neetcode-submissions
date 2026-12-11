class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        const processedString = s.split('').filter(this.isAlphaNum).map(c => c.toLowerCase());
        let leftPtr = 0;
        let rightPtr = processedString.length - 1;

        while (leftPtr < rightPtr) {
            if (processedString[leftPtr] !== processedString[rightPtr]) {
                return false;
            }
            leftPtr++;
            rightPtr--;
        }
        return true;
    }

    isAlphaNum(c: string) {
        const code = c.charCodeAt(0);
        return (code > 47 && code < 58) || // numeric (0-9)
        (code > 64 && code < 91) || // upper alpha (A-Z)
        (code > 96 && code < 123);
    }
}
