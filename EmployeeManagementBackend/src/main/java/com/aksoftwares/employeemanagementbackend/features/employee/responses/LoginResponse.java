package com.aksoftwares.employeemanagementbackend.features.employee.responses;

import com.aksoftwares.employeemanagementbackend.features.employee.model.Employee;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoginResponse {
    private  boolean success;
    private String message;
    private String jwtToken;
    private Employee data;
}
