const searchInsert = (nums, target) => {
  const helper = (start, end) => {
    if (end - start <= 1) {
      if (target <= nums[start]) return start;
      if (target <= nums[end]) return end;
      return end + 1;
    }

    const i = Math.floor((start + end) / 2);

    if (target > nums[i]) {
      return helper(i, end);
    }

    if (target < nums[i]) {
      return helper(start, i);
    }

    if (target === nums[i]) {
      return i;
    }
  };

  return helper(0, nums.length - 1);
};
