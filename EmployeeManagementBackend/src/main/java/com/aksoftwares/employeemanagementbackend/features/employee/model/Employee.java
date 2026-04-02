package com.aksoftwares.employeemanagementbackend.features.employee.model;

import com.aksoftwares.employeemanagementbackend.common.utils.Role;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Document("employee")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Employee {
    @Id
    private String empId;

    private String name;

    @Indexed(unique = true)
    private String email;

    @Indexed(unique = true)
    private String phone;

    private String address;

    private String role;
    private String designation;
    private String reportingManagerId;

    private String status;

    private List<String> skills;
    private List<String> projects;

    private String password;
}
