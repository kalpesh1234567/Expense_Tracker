package com.example.Expense_Tracker.Service;

import com.example.Expense_Tracker.DTO.MonthAmountDto;
import com.example.Expense_Tracker.DTO.Response.CategoryBreakDownResponseDto;
import com.example.Expense_Tracker.DTO.Response.DashBoardSummaryDto;
import com.example.Expense_Tracker.DTO.Response.MonthlyTrendResponseDto;
import com.example.Expense_Tracker.Repository.ExpenseRepository;
import com.example.Expense_Tracker.Repository.IncomeRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DashBoardService {

    private final IncomeRepository incomerepo;
    private final ExpenseRepository expenserepo;

    public DashBoardService(IncomeRepository inc,ExpenseRepository exp)
    {
        this.incomerepo=inc;
        this.expenserepo=exp;
    }

    public DashBoardSummaryDto getSummary() {
        DashBoardSummaryDto dto=new DashBoardSummaryDto();

        BigDecimal totalIncome = incomerepo.getTotalIncome();

        if (totalIncome == null) {
            totalIncome = BigDecimal.ZERO;
        }
        BigDecimal totalExpense = expenserepo.getTotalExpense();

        if (totalExpense == null) {
            totalExpense = BigDecimal.ZERO;
        }
        dto.setTotalIncome(totalIncome);
        dto.setTotalExpense(totalExpense);
        dto.setCurrentBalance(dto.getTotalIncome().subtract(dto.getTotalExpense()));

        return dto;
    }

    public List<CategoryBreakDownResponseDto> getCategory() {
            return expenserepo.getAllCategory();
    }

    public List<MonthlyTrendResponseDto> getMonthlyTrends() {

        List<MonthAmountDto> income=incomerepo.getAllMonthIncome();
        List<MonthAmountDto> expense=expenserepo.getAllMonthExpense();
   Map<Integer,MonthlyTrendResponseDto> mp=new HashMap<>();

    for(int i=0;i<income.size();i++)
    {
        Integer month =income.get(i).getMonth();
        BigDecimal amount=income.get(i).getAmount();

        mp.put(month,new MonthlyTrendResponseDto(month,amount,BigDecimal.ZERO));
    }

        for(int i=0;i<expense.size();i++)
        {
            Integer month =expense.get(i).getMonth();
            BigDecimal amount=expense.get(i).getAmount();

            if(mp.containsKey(month))
            {
                MonthlyTrendResponseDto dto = mp.get(month);
                dto.setExpense(amount);
            }

              else {
                MonthlyTrendResponseDto dto =
                        new MonthlyTrendResponseDto(
                                month,
                                BigDecimal.ZERO,
                                amount
                        );

                mp.put(month, dto);
            }
        }

        return mp.values().stream().toList();
    }
}
