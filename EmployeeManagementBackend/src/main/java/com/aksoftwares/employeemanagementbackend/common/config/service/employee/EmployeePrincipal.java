package com.aksoftwares.employeemanagementbackend.common.config.service.employee;

import com.aksoftwares.employeemanagementbackend.common.utils.EmployeeStatuses;
import com.aksoftwares.employeemanagementbackend.features.employee.model.Employee;
import org.jspecify.annotations.Nullable;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

public class EmployeePrincipal implements UserDetails {
    private final Employee employee;

    public  EmployeePrincipal(Employee employee) {
        this.employee = employee;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" +employee.getRole()));
    }

    @Override
    public @Nullable String getPassword() {
        return employee.getPassword();
    }

    @Override
    public String getUsername() {
        return employee.getEmail();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        if(employee.getStatus().equalsIgnoreCase(EmployeeStatuses.INACTIVE.name())) {
            return false;
        }
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {

        if(employee.getStatus().equalsIgnoreCase(EmployeeStatuses.ACTIVE.name()) ||
                        employee.getStatus().equalsIgnoreCase(EmployeeStatuses.ON_NOTICE_PERIOD.name())
        ) {
            return true;
        }

        return false;
    }

    public Employee getEmployee() {
        return employee;
    }
}
