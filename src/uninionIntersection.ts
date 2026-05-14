type userRole= "admin" | "guest";

const dashboardAccess=(role:userRole)=>{
      if(role=="admin"){
        console.log("Admin Dashboard");
      }
      else if(role =="guest"){
        console.log("guest dashboard");
      }
      else console.log("access denied");
}
dashboardAccess("admin");