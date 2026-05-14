"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dashboardAccess = (role) => {
    if (role == "admin") {
        console.log("Admin Dashboard");
    }
    else if (role == "guest") {
        console.log("guest dashboard");
    }
    else
        console.log("access denied");
};
dashboardAccess("admin");
//# sourceMappingURL=uninionIntersection.js.map