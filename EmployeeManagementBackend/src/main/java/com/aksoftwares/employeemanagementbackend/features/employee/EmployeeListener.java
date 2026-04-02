package com.aksoftwares.employeemanagementbackend.features.employee;

import com.aksoftwares.employeemanagementbackend.features.employee.model.Employee;
import org.springframework.data.mongodb.core.mapping.event.AbstractMongoEventListener;
import org.springframework.data.mongodb.core.mapping.event.BeforeConvertEvent;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class EmployeeListener extends AbstractMongoEventListener<Employee> {
    @Override
    public void onBeforeConvert(BeforeConvertEvent<Employee> event) {
        super.onBeforeConvert(event);
        Employee employee = event.getSource();
        if(employee.getEmpId() == null || employee.getEmpId().trim().isEmpty()) {
            String id = "EMP-" + UUID.randomUUID().toString();
            employee.setEmpId(id);
        }
    }
}
