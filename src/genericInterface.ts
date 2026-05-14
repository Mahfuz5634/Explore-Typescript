interface Developer<T>{
    name:string,
    salary:number,
    device:{
        brand:string,
        model:string,
        releasedYear:string
    }
    smartWatch:T;
}

const poorDeveloper:Developer<{
    hearRate:boolean,
    sleepTracking:boolean

}>={
    name:"Mahfuz",
    salary:20,
    device:{
        brand:"Dell",
        model:"h21",
        releasedYear:"2022"
    },
    smartWatch:{
       hearRate:true,
       sleepTracking:false
    }
}

console.log(poorDeveloper);