const s = 'abcda';
const longestPalindrome = s => {
  if (s.length === 2) return s[0] === s[1] ? s : s[0];
  const sArr = s.split('');
  const indexMap = sArr.reduce((acc, val, i) => {
    if (val in acc) acc[val].push(i);
    else acc[val] = [i];
    return acc;
  }, {});

  let bestValue = 0;
  let answerIndicies = [];
  for (const prop in indexMap) {
    const arr = indexMap[prop];
    if (arr.length === 1) continue;
    const arrLength = arr.length - 1;

    if (arr[arrLength] - arr[0] > bestValue) {
      for (let [i, val] of arr.entries()) {
        //[0,5,9,12]
        if (i === arrLength) break;
        for (let i2 = arrLength; i2 > i; i2--) {
          let firstIndex = val;
          let lastIndex = arr[i2];
          if (lastIndex - firstIndex > bestValue) {
            const checkForPalindrome = () => {
              firstIndex++;
              lastIndex--;
              if (lastIndex - firstIndex <= 0) {
                answerIndicies = [val, arr[i2] + 1];
                bestValue = arr[i2] - val;
                return;
              }
              sArr[firstIndex] === sArr[lastIndex] && checkForPalindrome();
            };
            checkForPalindrome();
          } else {
            break;
          }
        }
      }
    }
  }
  return bestValue
    ? sArr.slice(answerIndicies[0], answerIndicies[1]).join('')
    : s[0];
};

console.log(longestPalindrome(s));
