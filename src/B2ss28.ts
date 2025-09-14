type Callback = () => void;
function delayedCallback(callback: Callback, delay: number): void {
  setTimeout(() => {
    callback();
  }, delay);
}
delayedCallback(() => {
  console.log("Xin chào");
}, 2000);
