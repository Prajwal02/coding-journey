// Polyfill is JavaScript code that adds missing features in older browsers to ensure compatibility with modern web standards. It allows developers to use new JavaScript features without worrying about whether all users' browsers support them natively.

// Example: A polyfill for the Array.prototype.includes method
if (!Array.prototype.includes) {
  Array.prototype.includes = function(searchElement, fromIndex) {
    if (this == null) {
      throw new TypeError('"this" is null or not defined');
    }

    // Convert the array-like object to an actual array
    var o = Object(this);
    var len = o.length >>> 0;

    if (len === 0) {
      return false;
    }

    var n = fromIndex | 0;
    var k = Math.max(n >= 0 ? n : len - Math.abs(n), 0);

    while (k < len) {
      if (o[k] === searchElement) {
        return true;
      }
      k++;
    }
    return false;
  };
}

// This polyfill checks if the includes method is not already defined on Array.prototype. If it's missing, it defines the method, allowing older browsers to use it as if it were a native feature.

// Usage example:
var fruits = ['apple', 'banana', 'mango'];
console.log(fruits.includes('banana')); // true
console.log(fruits.includes('grape'));  // false    

// Note: In practice, developers often use polyfill libraries like core-js or polyfill.io to handle multiple polyfills efficiently.

