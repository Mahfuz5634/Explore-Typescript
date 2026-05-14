"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class counter {
    static count = 0;
    increment() {
        counter.count = counter.count + 1;
    }
    decrement() {
        counter.count = counter.count - 1;
    }
}
const instance1 = new counter();
instance1.increment();
//# sourceMappingURL=Static.js.map