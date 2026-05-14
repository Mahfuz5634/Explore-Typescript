"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class bankAccount {
    name;
    account;
    balance;
    constructor(name, account, balance) {
        this.name = name;
        this.account = account;
        this.balance = balance;
    }
    addBalance(bal) {
        this.balance = this.balance + bal;
        return this.balance;
    }
}
const mahfuzAcc = new bankAccount("Mahfuz", "1122", 1500);
console.log(mahfuzAcc);
mahfuzAcc.addBalance(50);
console.log(mahfuzAcc.balance);
//# sourceMappingURL=accessModifiers.js.map