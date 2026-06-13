package com.example.Expense_Tracker.Repository;

import com.example.Expense_Tracker.DTO.MonthAmountDto;
import com.example.Expense_Tracker.Model.Income;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.util.List;

public interface IncomeRepository extends JpaRepository<Income,Long> {
    @Query("select Sum(amount) from Income")
    BigDecimal getTotalIncome();

    @Query("""
    SELECT new com.example.Expense_Tracker.DTO.MonthAmountDto(
        MONTH(i.date),
        SUM(i.amount)
    )
    FROM Income i
    GROUP BY MONTH(i.date)
    """)
    List<MonthAmountDto> getAllMonthIncome();
}
