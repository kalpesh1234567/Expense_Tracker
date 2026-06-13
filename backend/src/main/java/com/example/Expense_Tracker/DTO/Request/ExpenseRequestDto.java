package com.example.Expense_Tracker.DTO.Request;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class ExpenseRequestDto {
    private String title;
    private BigDecimal amount;
    private Long categoryId;
    private LocalDate date;
    private String notes;
}
