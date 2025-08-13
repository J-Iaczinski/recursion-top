const fibs = (n) => {
   const arr = [0, 1];
   if (n < 0) return 'not valid';
   if (n === 0) return arr[0];
   if (n === 1) return arr;

   while (n > arr.length) {
      arr.push(arr[arr.length - 2] + arr[arr.length - 1]);
   }

   return arr;
};

console.log(fibs(0)); // [0]
console.log(fibs(1)); // [1]
console.log(fibs(8)); // [0, 1, 1, 2, 3, 5, 8, 13]
console.log(fibs(-4)); // ['not valid']
