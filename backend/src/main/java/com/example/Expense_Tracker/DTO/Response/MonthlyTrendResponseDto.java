package com.example.Expense_Tracker.DTO.Response;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
public class MonthlyTrendResponseDto {
    private Integer month;
    private BigDecimal income;
    private BigDecimal expense;


}
