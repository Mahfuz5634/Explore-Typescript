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
    set addBalance(bal) {
        this.balance = this.balance + bal;
    }
    get getBalance() {
        return this.balance;
    }
}
const mahfuzAcc = new bankAccount("Mahfuz", "1122", 1500);
mahfuzAcc.addBalance = 500;
console.log(mahfuzAcc.getBalance);
console.log(mahfuzAcc);
//# sourceMappingURL=GetterSetter.js.map