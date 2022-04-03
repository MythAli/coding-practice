const height = [1, 8, 6, 2, 5, 4, 8, 3, 7];
const maxArea = height => {
  let maxAm = 0;

  for (const [i, val] of height.entries()) {
    for (let i2 = height.length - 1; i2 > 0; i2--) {
      if (height[i2] >= val) {
        const am = (i2 - i) * val;
        maxAm = Math.max(am, maxAm);
        break;
      }
      const am = (i2 - i) * height[i2];
      maxAm = Math.max(am, maxAm);
    }
  }
  return maxAm;
};

console.log(maxArea(height));
