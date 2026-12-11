class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        chars = list(s)
        for c in t:
            if c not in chars:
                return False
            chars.remove(c)
        return len(chars) == 0