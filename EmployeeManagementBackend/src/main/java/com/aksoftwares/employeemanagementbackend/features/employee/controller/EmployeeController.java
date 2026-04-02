package com.aksoftwares.employeemanagementbackend.features.employee.controller;

import com.aksoftwares.employeemanagementbackend.features.employee.model.Employee;
import com.aksoftwares.employeemanagementbackend.features.employee.model.LoginRequest;
import com.aksoftwares.employeemanagementbackend.features.employee.responses.EmployeeRegisterResponse;
import com.aksoftwares.employeemanagementbackend.features.employee.responses.LoginResponse;
import com.aksoftwares.employeemanagementbackend.features.employee.services.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/employee")
public class EmployeeController {
    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    @PostMapping("/register")
    public ResponseEntity<EmployeeRegisterResponse> registerEmployee(@RequestBody Employee employee) {
        EmployeeRegisterResponse response = employeeService.registerEmployee(employee);
        if(response.isSuccess()) {
            return ResponseEntity.status(HttpStatus.OK).body(response);
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> loginResponse(@RequestBody LoginRequest loginRequest) {
        LoginResponse loginResponse = employeeService.loginResponse(loginRequest);
        if(loginResponse.isSuccess()) {
            return ResponseEntity.status(HttpStatus.OK).body(loginResponse);
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(loginResponse);
        }
    }

    @PostMapping("/verify")
    public String verify(@RequestBody LoginRequest loginRequest) {
        return employeeService.verify(loginRequest);
    }
}
