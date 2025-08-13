const array = [3, 2, 1, 13, 8, 5, 0, 1];

const mergeSort = (array) => {
   if (array.length < 2) {
      return array;
   }

   const divide = Math.floor(array.length / 2);
   const leftArr = array.slice(0, divide);
   const rightArr = array.slice(divide);

   return merge(mergeSort(leftArr), mergeSort(rightArr));
};

const merge = (left, right) => {
   const sortedArr = [];

   while (left.length && right.length) {
      if (left[0] <= right[0]) {
         sortedArr.push(left.shift());
      } else {
         sortedArr.push(right.shift());
      }
   }

   return [...sortedArr, ...left, ...right];
};

console.log(mergeSort(array));
