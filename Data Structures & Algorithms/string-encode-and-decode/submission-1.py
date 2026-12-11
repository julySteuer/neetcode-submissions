class Solution:

    def encode(self, strs: List[str]) -> str:
        return "/b".join(list(map(lambda elem: elem.replace("/b", "/*b"), strs)) + [""])

    def decode(self, s: str) -> List[str]:
        ret_lst = list(map(lambda elem: elem.replace("/*b", "/b"), s.split("/b")))
        ret_lst.pop()
        return ret_lst