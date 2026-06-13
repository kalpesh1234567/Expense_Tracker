package com.example.Expense_Tracker.Service;

import com.example.Expense_Tracker.DTO.Request.ExpenseRequestDto;
import com.example.Expense_Tracker.Exception.ExpenseNotFoundException;
import com.example.Expense_Tracker.Model.Category;
import com.example.Expense_Tracker.Model.Expense;
import com.example.Expense_Tracker.Repository.CategoryRepostioy;
import com.example.Expense_Tracker.Repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExpenseService {

    private final ExpenseRepository repo;
    private final CategoryRepostioy categoryRepostioy;
    @Autowired
    public ExpenseService(ExpenseRepository repo,CategoryRepostioy categoryRepostioy) {
        this.repo = repo;
        this.categoryRepostioy=categoryRepostioy;
    }

    public Expense createExpense(ExpenseRequestDto exp) {
        Category category= categoryRepostioy.findById(exp.getCategoryId()).
                orElseThrow(()->(new ExpenseNotFoundException("Category Not Found")));

        Expense expense = new Expense();

        expense.setTitle(exp.getTitle());
        expense.setAmount(exp.getAmount());
        expense.setDate(exp.getDate());
        expense.setNotes(exp.getNotes());
        expense.setCategory(category);

        return repo.save(expense);
    }

    public List<Expense> getAllExpenses() {
        if(repo.findAll().isEmpty()) throw new ExpenseNotFoundException("No expenses Found");

        return repo.findAll();
    }

    public Expense getExpenseById(Long id) {
        return repo.findById(id).orElseThrow(()->(new ExpenseNotFoundException("expense not found for this id ")));
    }

    public Expense editExpense(Long id, ExpenseRequestDto dto) {

        Expense expense = repo.findById(id)
                .orElseThrow(() ->
                        new ExpenseNotFoundException(
                                "Expense not found with id " + id));

        Category category = categoryRepostioy
                .findById(dto.getCategoryId())
                .orElseThrow(() ->
                        new ExpenseNotFoundException(
                                "Category not found with id "
                                        + dto.getCategoryId()));

        expense.setTitle(dto.getTitle());
        expense.setAmount(dto.getAmount());
        expense.setDate(dto.getDate());
        expense.setNotes(dto.getNotes());
        expense.setCategory(category);

        return repo.save(expense);
    }

    public void deleteExpense(Long id) {
        if(repo.findById(id).isEmpty()) throw new ExpenseNotFoundException("Expense Not Presnet for this id ");
        repo.deleteById(id);
    }
}
