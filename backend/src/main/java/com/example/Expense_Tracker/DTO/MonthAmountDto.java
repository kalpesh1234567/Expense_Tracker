package com.example.Expense_Tracker.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Data
@Getter
@Setter
@AllArgsConstructor
public class MonthAmountDto {
    private Integer month;
    private BigDecimal amount;
}
