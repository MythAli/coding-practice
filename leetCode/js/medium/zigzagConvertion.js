// 'HowAreYouDoingAli' // 3
// `
// H   r   u   n   i           >> 'HrunioAeoDiglwYoA'
// o A e o D i g l
// w   Y   o   A
// ` //////////////////////////// // 4
// `
// H     Y     n               >> 'HYnoeoigwruoAiADl'
// o   e o   i g
// w r   u o   A i
// A     D     l
// ` //////////////////////////// // 5
// `
// H       u       i           >> 'HuiooDlwYoAAeigrn'
// o     o D     l
// w   Y   o   A
// A e     i g
// r       n
// ` //////////////////////////// // 6
// `
// H         o                 >> 'HooDiwunAogrYAiel'
// o       D i
// w     u   n
// A   o     g
// r Y       A i
// e         l
// `;
// ////////////////////////////

const s = 'HowAreYouDoingAli';
const numRows = 3;

const convert = (s, numRows) => {
  if (numRows === 1) return s;
  const arr = [];
  for (let i = 0; i < numRows; i++) arr.push([]);
  let i = 0;
  let sLength = s.length;
  let down = true;
  let i2 = 0;
  while (i < sLength) {
    arr[i2].push(s[i]);
    down ? i2++ : i2--;
    if (i2 === numRows - 1) down = false;
    if (i2 === 0) down = true;
    i++;
  }
  return arr.flat().join('');
};

// OR
const convert2 = (s, numRows) => {
  if (numRows === 1) return s;
  const arr = [];
  for (let i = 0; i < numRows; i++) arr.push([]);

  let i = numRows;
  let stop = s.length + i;
  let i2 = 0;
  while (i < stop) {
    arr[i2].push(s[i - numRows]);
    i2 = Math.abs((i++ % ((numRows - 1) * 2)) - numRows + 1);
  }
  return arr.flat().join('');
};

console.log(convert2(s, numRows));
