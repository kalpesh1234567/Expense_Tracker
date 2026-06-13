package com.example.Expense_Tracker.Controller;

import com.example.Expense_Tracker.DTO.Response.CategoryBreakDownResponseDto;
import com.example.Expense_Tracker.DTO.Response.DashBoardSummaryDto;
import com.example.Expense_Tracker.DTO.Response.MonthlyTrendResponseDto;
import com.example.Expense_Tracker.Service.DashBoardService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
public class DashBoardController {

    private final DashBoardService service;

    public DashBoardController(DashBoardService service) {
        this.service = service;
    }

    @GetMapping("/summary")
    public DashBoardSummaryDto getSummary()
    {
        return service.getSummary();
    }

    @GetMapping("/category-breakdown")
    public List<CategoryBreakDownResponseDto> getCategory()
    {
        return service.getCategory();
    }

    @GetMapping("/monthly-trends")
    public List<MonthlyTrendResponseDto> getMonthlyTrends()
    {
        return service.getMonthlyTrends();
    }
}
