type richPeople={
    bike:string,
    car:string,
    ship:string
}

type checkVehicle<T>= T extends keyof richPeople ? true :false;

type hasbike=checkVehicle<"honda">;