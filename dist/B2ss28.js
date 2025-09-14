"use strict";
function delayedCallback(callback, delay) {
    setTimeout(() => {
        callback();
    }, delay);
}
delayedCallback(() => {
    console.log("Xin chào");
}, 2000);
