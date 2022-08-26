import timeit


def twoSum1(nums: list[int], target: int) -> list[int]:
    my_list = []
    length = len(nums)
    for i, num in enumerate(nums):
        if num in my_list:
            continue
        for i2 in range(i + 1, length):
            if num + nums[i2] == target:
                return [i, i2]
        my_list.append(num)


def twoSum2(nums: list[int], target: int) -> list[int]:
    my_list = []
    for num in sorted(nums):
        if num in my_list:
            continue
        remainder = target - num
        if remainder in nums:
            return [nums.index(num), len(nums) - nums[::-1].index(remainder) - 1]
            # We're getting the second index this way in case there is a duplicate number, and we don't want to get the same index twice
        my_list.append(num)


def twoSum3(nums: list[int], target: int) -> list[int]:
    prevMap = {}

    for i, n in enumerate(nums):
        diff = target - n
        if diff in prevMap:
            return [prevMap[diff], i]
        prevMap[n] = i


print(twoSum2([5, 7, 0, 14, 64, 47, 103, 4, 4], 8))


if __name__ == "__main__":
    print(
        timeit.timeit(
            "x = twoSum1([4, 5, 4, 7, 0, 14, 64, 47, 103], 110)",
            setup="from __main__ import twoSum1",
            number=10000,
        )
    )
    print(
        timeit.timeit(
            "x = twoSum2([4, 5, 4, 7, 0, 14, 64, 47, 103], 110)",
            setup="from __main__ import twoSum2",
            number=10000,
        )
    )
    print(
        timeit.timeit(
            "x = twoSum3([4, 5, 4, 7, 0, 14, 64, 47, 103], 110)",
            setup="from __main__ import twoSum3",
            number=10000,
        )
    )
