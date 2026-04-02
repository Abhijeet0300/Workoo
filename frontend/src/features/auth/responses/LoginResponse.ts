import type { EmployeeData } from "./EmployeeData";

export interface LoginResponse {
    success : boolean,
    message : string,
    jwtToken : string,
    data : EmployeeData
}