"use strict";
function checkCondition(boolean, callback) {
    setTimeout(() => {
        callback(boolean);
    }, 1000);
}
checkCondition(false, (result) => {
    console.log(`Điều kiện trả về: ${result}`);
});
