class Solution {
    private readonly lookup = new Map([
        ['(', ')'],
        ['{', '}'],
        ['[', ']']
    ]);
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const stck = [];
        for (let c of s) {
            const val = this.lookup.get(c);
            if (val !== undefined) {
                stck.push(val);
                continue;
            }
            if (stck.pop() === c) {
                continue;
            }
            return false;
        }
        return stck.length === 0;
    }
}
