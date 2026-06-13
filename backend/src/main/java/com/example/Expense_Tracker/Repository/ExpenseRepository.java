package com.example.Expense_Tracker.Repository;

import com.example.Expense_Tracker.DTO.MonthAmountDto;
import com.example.Expense_Tracker.DTO.Response.CategoryBreakDownResponseDto;
import com.example.Expense_Tracker.Model.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense,Long> {

    @Query("select Sum(amount) from Expense")
    BigDecimal getTotalExpense();

    @Query("""
    SELECT new com.example.Expense_Tracker.DTO.Response.CategoryBreakDownResponseDto(
        e.category.name,
        SUM(e.amount),
        e.category.color
    )
    FROM Expense e
    GROUP BY e.category.name, e.category.color
""")
    List<CategoryBreakDownResponseDto> getAllCategory();

    @Query("""
    SELECT new com.example.Expense_Tracker.DTO.MonthAmountDto(
        MONTH(e.date),
        SUM(e.amount)
    )
    FROM Expense e
    GROUP BY MONTH(e.date)
    """)
    List<MonthAmountDto> getAllMonthExpense();
}
