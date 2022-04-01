const stickyCalc = (operator, n1, n2) => {
  const num1 = Math.round(n1);
  const num2 = Math.round(n2);
  const answer = num1 + '' + num2;
  return Math.round(eval(`${answer}${operator}${num2}`));
};

console.log(stickyCalc('/', 2, 3));
console.dir(String.__proto__);
