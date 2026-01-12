
const Utils = {
    // --- String Manipulation ---
    reverseString: function(str) {
      return str.split('').reverse().join('');
    },
  
    countCharacters: function(str) {
      return str.length;
    },
  
    capitalizeWords: function(sentence) {
      return sentence
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    },
  
    // --- Array Functions ---
    findMax: function(arr) {
      return Math.max(...arr);
    },
  
    findMin: function(arr) {
      return Math.min(...arr);
    },
  
    sumArray: function(arr) {
      return arr.reduce((sum, num) => sum + num, 0);
    },
  
    filterArray: function(arr, conditionFunc) {
      return arr.filter(conditionFunc);
    },
  
    // --- Mathematical Functions ---
    factorial: function(n) {
      if (n === 0 || n === 1) return 1;
      let result = 1;
      for (let i = 2; i <= n; i++) {
        result *= i;
      }
      return result;
    },
  
    isPrime: function(num) {
      if (num <= 1) return false;
      for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
      }
      return true;
    },
  
    fibonacci: function(n) {
      const sequence = [];
      for (let i = 0; i < n; i++) {
        if (i === 0) sequence.push(0);
        else if (i === 1) sequence.push(1);
        else sequence.push(sequence[i - 1] + sequence[i - 2]);
      }
      return sequence;
    }
  };
  
  // --- Usage Examples ---
  console.log(Utils.reverseString("hello"));       // "olleh"
  console.log(Utils.countCharacters("hello"));     // 5
  console.log(Utils.capitalizeWords("hello world")); // "Hello World"
  
  console.log(Utils.findMax([1, 2, 3, 4]));        // 4
  console.log(Utils.findMin([1, 2, 3, 4]));        // 1
  console.log(Utils.sumArray([1, 2, 3, 4]));       // 10
  console.log(Utils.filterArray([1,2,3,4,5,6], x => x%2===0)); // [2,4,6]
  
  console.log(Utils.factorial(5));                 // 120
  console.log(Utils.isPrime(7));                   // true
  console.log(Utils.fibonacci(10));               // [0,1,1,2,3,5,8,13,21,34]
  
