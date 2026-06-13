package com.example.Expense_Tracker.Exception;

public class CategoryNotFoundException extends RuntimeException{
   public CategoryNotFoundException(String msg)
    {
        super(msg);
    }
}
