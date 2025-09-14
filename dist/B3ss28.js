"use strict";
function processArray(arr, callback) {
    arr.forEach((value, index) => {
        setTimeout(() => {
            callback(value);
        }, index * 1000);
    });
}
processArray([1, 2, 3, 4, 5], (value) => {
    console.log(`Phẩn tử thứ ${value}`);
});
