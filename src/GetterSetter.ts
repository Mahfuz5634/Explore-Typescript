class bankAccount{
    name:string;
     account:string;
     balance:number;

    constructor(name:string , account:string, balance:number){
         this.name=name;
         this.account=account
         this.balance=balance
    }
    set addBalance(bal:number){
       this.balance=this.balance+bal;
       
    }
    get getBalance(){
        return this.balance
    }
}

const mahfuzAcc=new bankAccount("Mahfuz","1122",1500);
mahfuzAcc.addBalance=500;
console.log(mahfuzAcc.getBalance);
console.log(mahfuzAcc);
