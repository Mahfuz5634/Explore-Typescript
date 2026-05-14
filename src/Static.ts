class counter{
    static count:number = 0;

    increment(){
        counter.count=counter.count+1;
    }
    decrement(){
        counter.count=counter.count-1;
    }
}

const instance1=new counter();
instance1.increment();
