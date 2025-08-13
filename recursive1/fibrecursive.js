const fibsRec = (n, arr = [0, 1]) => {
   if (n < 0) return 'not valid';
   if (n === 0) return arr[0];
   if (n === 1) return arr;

   if (arr.length >= n) {
      return arr;
   }

   arr.push(arr[arr.length - 2] + arr[arr.length - 1]);
   return fibsRec(n, arr);
};

console.log(fibsRec(0));
console.log(fibsRec(1));
console.log(fibsRec(8));
console.log(fibsRec(-4));
