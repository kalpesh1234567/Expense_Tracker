package com.example.Expense_Tracker.Repository;

import com.example.Expense_Tracker.Model.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepostioy extends JpaRepository<Category,Long> {

}
