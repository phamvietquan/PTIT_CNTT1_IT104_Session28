"use strict";
function myFilter(arr, value, callback) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            result.push(arr[i]);
        }
    }
    callback(result);
}
const numbers08 = [1, 2, 2, 3, 4, 5, 6];
myFilter(numbers08, 2, (result) => {
    console.log(result);
});
myFilter(numbers08, 10, (result) => {
    console.log(result);
});
