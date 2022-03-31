const myAtoi = s => {
  let bounds = [-2147483648, 2147483647];
  const sTrimmed = s.trimStart();

  let sign = 0;
  if (isNaN(sTrimmed[0])) {
    if (sTrimmed[0] === '-') sign = -1;
    else if (sTrimmed[0] === '+') sign = +1;
    else return 0;
  }

  let start = sign ? 1 : 0;
  sign = sign || +1;
  let stillNum = true;
  let i = start;
  while (stillNum) {
    if (!isNaN(+sTrimmed[i]) && sTrimmed[i] !== ' ') {
      i++;
    } else {
      stillNum = false;
    }
  }

  let answer = sign * sTrimmed.slice(start, i);
  if (answer < bounds[0]) {
    answer = bounds[0];
  }
  if (answer > bounds[1]) {
    answer = bounds[1];
  }
  return answer;
};

const s = '   +0 123';
console.log(myAtoi(s));
