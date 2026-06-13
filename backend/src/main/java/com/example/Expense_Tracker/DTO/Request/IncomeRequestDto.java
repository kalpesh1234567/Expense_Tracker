package com.example.Expense_Tracker.DTO.Request;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class IncomeRequestDto {
    private String title;
    private BigDecimal amount;
    private LocalDate date;
    private String notes;
}
