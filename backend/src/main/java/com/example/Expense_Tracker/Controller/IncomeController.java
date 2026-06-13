package com.example.Expense_Tracker.Controller;

import com.example.Expense_Tracker.DTO.Request.IncomeRequestDto;
import com.example.Expense_Tracker.Service.IncomeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/income")
public class IncomeController {
    private final IncomeService service;

    public IncomeController(IncomeService service) {
        this.service = service;
    }

    @PostMapping("")
    public ResponseEntity <?>createIncome(@RequestBody IncomeRequestDto dto)
    {
        return new ResponseEntity<>(service.createIncome(dto), HttpStatus.CREATED);
    }

    @GetMapping("")
    public ResponseEntity<?> getAllIncomes()
    {
        return new ResponseEntity<>(service.getAllIncomes(),HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getIncomeById(@PathVariable Long id)
    {
        return new ResponseEntity<>(service.getIncomeById(id),HttpStatus.OK);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateIncomeById(@PathVariable Long id ,@RequestBody IncomeRequestDto dto)
    {
        return new ResponseEntity<>(service.updateIncomeById(id,dto),HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteIncomeById(@PathVariable Long id)
    {
        service.deleteIncomeById(id);
        return ResponseEntity.noContent().build();
    }

}
