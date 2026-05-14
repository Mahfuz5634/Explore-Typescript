"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const add = (n1, n2) => {
    if (typeof n1 === "number" && typeof n2 === "number") {
        return n1 + n2;
    }
    else {
        return n1.toString() + n2.toString();
    }
};
console.log(add("2", 2));
console.log(add(2, 2));
const guard = (user) => {
    if ("role" in user) {
        console.log(user.role);
    }
};
//# sourceMappingURL=TypeGuard.js.map