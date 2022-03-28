const l1 = {
  //[2, 4, 3]
  val: 2,
  next: {
    val: 4,
    next: {
      val: 3,
      next: null,
    },
  },
};

const l2 = {
  //[5, 6, 4]
  val: 5,
  next: {
    val: 6,
    next: {
      val: 4,
      next: null,
    },
  },
};

// 342 + 465 = 807.

// const result = {
//   // [7, 0, 8]
//   val: 7,
//   next: {
//     val: 0,
//     next: {
//       val: 8,
//       next: null,
//     },
//   },
// };

/////////////////////////////////////
const l3 = {
  //[9, 9, 9, 9, 9, 9, 9]
  val: 9,
  next: {
    val: 9,
    next: {
      val: 9,
      next: {
        val: 9,
        next: {
          val: 9,
          next: {
            val: 9,
            next: {
              val: 9,
              next: null,
            },
          },
        },
      },
    },
  },
};

const l4 = {
  //[9, 9, 9, 9]
  val: 9,
  next: {
    val: 9,
    next: {
      val: 9,
      next: {
        val: 9,
        next: null,
      },
    },
  },
};

// 9999999 + 9999 = 10009998

// const result2 = {
//   // [8, 9, 9, 9, 0, 0, 0, 1]
//   val: 8,
//   next: {
//     val: 9,
//     next: {
//       val: 9,
//       next: {
//         val: 9,
//         next: {
//           val: 0,
//           next: {
//             val: 0,
//             next: {
//               val: 0,
//               next: {
//                 val: 1,
//                 next: null,
//               },
//             },
//           },
//         },
//       },
//     },
//   },
// };

// SOLUTION:

const addTwoNumbers = (l1, l2) => {
  let val = l1.val + l2.val;
  let carry = val > 9;
  val = carry ? val % 10 : val;
  const answer = { val, next: null };
  let currentNode = answer;
  let current1 = l1.next,
    current2 = l2.next;
  while (current1 || current2 || carry) {
    const val1 = current1 ? current1.val : 0;
    const val2 = current2 ? current2.val : 0;
    let val = val1 + val2 + (carry ? 1 : 0);
    carry = val > 9;
    val = carry ? val % 10 : val;
    currentNode.next = { val, next: null };
    currentNode = currentNode.next;
    current1 = current1 ? current1.next : null;
    current2 = current2 ? current2.next : null;
  }
  return answer;
};

console.log(addTwoNumbers(l1, l2));
///////////////////////////////////////////////////////////////////////

// SOLUTION FOR NUMBERS THAT HAVE LESS THAN 16 or 17 digits
// const addTwoNumbers = (l1, l2) => {
//   const listToInt = list => {
//     let current = list;
//     let val1 = '';
//     while (current) {
//       val1 = current.val + val1;
//       current = current.next;
//     }
//     return +val1;
//   };

//   const totalNum = listToInt(l1) + listToInt(l2) + '';

//   let count = totalNum.length - 1;

//   const result2 = { val: +totalNum[count], next: null };
//   let current = result2;

//   while (count > 0) {
//     count--;
//     current.next = { val: +totalNum[count], next: null };
//     current = current.next;
//   }

//   return result2;
// };
