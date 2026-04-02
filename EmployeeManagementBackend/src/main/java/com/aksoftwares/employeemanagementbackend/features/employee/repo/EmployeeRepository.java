package com.aksoftwares.employeemanagementbackend.features.employee.repo;

import com.aksoftwares.employeemanagementbackend.features.employee.model.Employee;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EmployeeRepository extends MongoRepository<Employee, String> {

    @Query("{ 'empId' : ?0 }")
    Optional<Employee> findByEmployeeId(String id);

    @Query("{ 'email' : ?0 }")
    Optional<Employee> findByEmployeeEmail(String email);
}
