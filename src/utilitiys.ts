type product={
    id:number,
    name:string,
    color:string,
    company:string
}

type productSummary=Pick<product,"id"| "name">

type productSummary1=Omit<product,"company">


//Requires
//partial`