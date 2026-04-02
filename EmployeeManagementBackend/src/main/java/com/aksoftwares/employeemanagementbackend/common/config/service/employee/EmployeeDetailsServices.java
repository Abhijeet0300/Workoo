package com.aksoftwares.employeemanagementbackend.common.config.service.employee;

import com.aksoftwares.employeemanagementbackend.features.employee.model.Employee;
import com.aksoftwares.employeemanagementbackend.features.employee.repo.EmployeeRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@Slf4j
public class EmployeeDetailsServices implements UserDetailsService {
    @Autowired
    private EmployeeRepository employeeRepository;



    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Optional<Employee> optionalEmployee = employeeRepository.findByEmployeeEmail(email);

        if(!optionalEmployee.isPresent()) {
            log.error("Employee not found");
            throw new UsernameNotFoundException("Employee not found");
        }

        log.info("Employee Found: " + optionalEmployee.get().getName());
        return new EmployeePrincipal(optionalEmployee.get());
    }
}
