class bankAccount{
    name:string;
    readonly account:string;
    private balance:number;

    constructor(name:string , account:string, balance:number){
         this.name=name;
         this.account=account
         this.balance=balance
    }
    addBalance(bal:number){
       this.balance=this.balance+bal;
       return this.balance
    }
}

const mahfuzAcc=new bankAccount("Mahfuz","1122",1500);
console.log(mahfuzAcc);
mahfuzAcc.addBalance(50);
console.log(mahfuzAcc.balance);