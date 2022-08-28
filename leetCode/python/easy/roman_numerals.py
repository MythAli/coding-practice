# IV = 4 and IX = 9 (I = 1, V = 5, X = 10)
# XL = 40 XC = 90 (X = 10, L = 50, C = 100)
# CD = 400 and CM = 900 (C = 100, D = 500, M = 1000)



def romanToInt(s: str) -> int:
    roman_numerals = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
    arr = [roman_numerals[rn] for rn in s[::-1]]
    answer = arr[0]
    for i, num in enumerate(arr[1:]):
        if num < arr[i]:
            answer -= num
            continue
        answer += num
    return answer


print(romanToInt("LVIII"))
