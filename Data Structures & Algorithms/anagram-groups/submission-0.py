class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        anagrams = []
        for string in strs:
            s = False
            for anagram in anagrams:
                if self.check_anagram(string, anagram[0]):
                    s = True
                    anagram.append(string)
            if not s:
                anagrams.append([string])
        return anagrams

                

    def check_anagram(self, x, y):
        e = list(x)
        for el in y:
            if el not in e:
                return False
            e.remove(el)
        return len(e) == 0