package com.example.Expense_Tracker.Controller;

import com.example.Expense_Tracker.DTO.Request.ExpenseRequestDto;
import com.example.Expense_Tracker.Model.Expense;
import com.example.Expense_Tracker.Service.ExpenseService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    private final ExpenseService service;

    public ExpenseController(ExpenseService service) {
        this.service = service;
    }

    @PostMapping("")
    public ResponseEntity<Expense> createExpense(@RequestBody ExpenseRequestDto exp)
    {
        return new ResponseEntity<>(service.createExpense(exp), HttpStatus.CREATED);
    }

    @GetMapping("")
    public List<Expense> getAllExpense()
    {
        return service.getAllExpenses();
    }

    @GetMapping("/{id}")
    public Expense getExpenseById(@PathVariable Long id)
    {
        return service.getExpenseById(id);
    }

    @PutMapping("/{id}")
    public Expense editExpense(@PathVariable Long id,@RequestBody ExpenseRequestDto dto)
    {
        return service.editExpense(id,dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpense(
            @PathVariable Long id) {

        service.deleteExpense(id);
        return ResponseEntity.noContent().build();
    }
}
