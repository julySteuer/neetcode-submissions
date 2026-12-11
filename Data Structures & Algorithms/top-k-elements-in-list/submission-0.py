class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        freq = {}
        for num in nums:
            if num not in freq:
                freq[num] = 0
            freq[num] += 1
        return list(map(lambda elem: elem[0], sorted(freq.items(), key = lambda tup: tup[1], reverse = True)))[:k]
        
        