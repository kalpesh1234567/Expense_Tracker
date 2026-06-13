package com.example.Expense_Tracker.DTO.Response;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
public class CategoryBreakDownResponseDto {

    private String name;
    private BigDecimal amount;
    private String color;
}
