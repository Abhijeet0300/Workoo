package com.aksoftwares.employeemanagementbackend.features.employee.services;

import com.aksoftwares.employeemanagementbackend.common.config.service.JwtService;
import com.aksoftwares.employeemanagementbackend.common.config.service.employee.EmployeePrincipal;
import com.aksoftwares.employeemanagementbackend.features.employee.model.Employee;
import com.aksoftwares.employeemanagementbackend.features.employee.model.LoginRequest;
import com.aksoftwares.employeemanagementbackend.features.employee.repo.EmployeeRepository;
import com.aksoftwares.employeemanagementbackend.features.employee.responses.EmployeeRegisterResponse;
import com.aksoftwares.employeemanagementbackend.features.employee.responses.LoginResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@Slf4j
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public  EmployeeService(EmployeeRepository employeeRepository, PasswordEncoder passwordEncoder, AuthenticationManager authenticationManager, JwtService jwtService) {
        this.employeeRepository = employeeRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    public EmployeeRegisterResponse registerEmployee(Employee employee) {
        Optional<Employee> existingEmployee = employeeRepository.findByEmployeeId(employee.getEmpId());

        if(existingEmployee.isPresent()) {
            return new EmployeeRegisterResponse(false, "Employee already exists");
        } else {
            String encodedPassword = passwordEncoder.encode(employee.getPassword());
            employee.setPassword(encodedPassword);
            employeeRepository.save(employee);
            return new EmployeeRegisterResponse(true, "Employee registered successfully");
        }
    }


    public LoginResponse loginResponse(LoginRequest loginRequest) {
        LoginResponse loginResponse = new LoginResponse();


        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword())
            );

            EmployeePrincipal employeePrincipal = (EmployeePrincipal) authentication.getPrincipal();
            if(employeePrincipal != null) {
                Employee employee = employeePrincipal.getEmployee();

                loginResponse.setSuccess(true);
                loginResponse.setMessage("Successfully logged in.");
                loginResponse.setJwtToken(jwtService.generateJwtToken(employee.getEmail(), employee.getPassword()));
                loginResponse.setData(employee);
            } else {
                log.error("Authentication succeeded but Principal is null for email: {}", loginRequest.getEmail());
                loginResponse.setSuccess(false);
                loginResponse.setMessage("An internal error occurred. Please try again.");
                loginResponse.setJwtToken(null);
                loginResponse.setData(null);
            }

        } catch (BadCredentialsException e) {
            log.warn("Login failed for user: {}", loginRequest.getEmail());
            loginResponse.setSuccess(false);
            loginResponse.setMessage("Invalid email or password.");
            loginResponse.setJwtToken(null);
            loginResponse.setData(null);
        } catch(LockedException e) {
            log.warn("Account is locked for user: {}", loginRequest.getEmail());
            loginResponse.setSuccess(false);
            loginResponse.setMessage("Account is locked for user: " + loginRequest.getEmail());
            loginResponse.setJwtToken(null);
            loginResponse.setData(null);
        } catch (DisabledException e) {
            log.warn("Account is disabled for user: {}", loginRequest.getEmail());
            loginResponse.setSuccess(false);
            loginResponse.setMessage("Account is disabled for user: " + loginRequest.getEmail());
            loginResponse.setJwtToken(null);
            loginResponse.setData(null);
        }
        return loginResponse;
    }

    public String verify(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword())
        );

        if(authentication.isAuthenticated()) {
            return jwtService.generateJwtToken(loginRequest.getEmail(),  loginRequest.getPassword());
        }

        return "failed";
    }
}
