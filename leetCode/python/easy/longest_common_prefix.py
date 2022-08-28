def longestCommonPrefix(strs: list[str]) -> str:
    if len(strs) == 1:
        return strs[0]
    word = strs[0]
    answer = ""
    cont = True
    for i in range(1, len(word) + 1):
        if not cont:
            break
        word_slice = word[:i]
        for s in strs:
            if word_slice == s[:i]:
                continue
            cont = False
            break
        else:
            answer = word_slice
            cont = True
    return answer


print(longestCommonPrefix(["flower", "flow", "flight"]))


# Accidently created a function that finds prefix in any part of the word, not just the start
# def longestCommonPrefix(strs: list[str]) -> str:
#     # Find shortest word
#     word = min(strs, key=len)
#     smallest = len(word)

#     # Find answer
#     answer = ""
#     length = 0
#     for i in range(smallest):  # Example: "flow" -> "flow", "low", "ow", "l"
#         if length > len(word[i:]):  # len(word[i:]) is decreasing
#             break
#         word = word[i:] + " "  # So that [:-1] can read the full word
#         for i2 in range(-1, -len(word), -1):
#             # Example: "flow" -> "flow", "flo", "fl", "f"
#             word_slice = word[:i2]
#             if len(word_slice) > len(answer):
#                 for s in strs:
#                     if word_slice in s:
#                         continue
#                     break
#                 else:
#                     answer = word_slice
#                     length = len(answer)
#     return answer


# print(longestCommonPrefix(["flower", "flow", "flight"]))
