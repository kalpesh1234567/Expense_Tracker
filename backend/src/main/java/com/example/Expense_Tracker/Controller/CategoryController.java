package com.example.Expense_Tracker.Controller;

import com.example.Expense_Tracker.Model.Category;
import com.example.Expense_Tracker.Service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    private final CategoryService service;
    @Autowired
    public CategoryController(CategoryService service) {
        this.service = service;
    }

    @PostMapping("")
    public ResponseEntity<Category> createCategory(@RequestBody Category c)
    {
       return new ResponseEntity<>(service.createCategory(c),HttpStatus.CREATED);
    }

    @GetMapping("")
    public ResponseEntity<List<Category>> getAllCategories()
    {
        return new ResponseEntity<>(service.getAllCategory(),HttpStatus.OK);
    }

    @GetMapping("{id}")
    public ResponseEntity<Category> getCategoryById(@PathVariable Long id)
    {
        return new ResponseEntity<>(service.getCategoryById(id),HttpStatus.OK);
    }

    @PutMapping("{id}")
    public ResponseEntity<Category> updateCategoryById(@PathVariable Long id,@RequestBody Category c)
    {
        return new ResponseEntity<>(service.updateCategoryById(id,c),HttpStatus.OK);
    }

    @DeleteMapping("{id}")
    public ResponseEntity<Void> deleteCategoryById(@PathVariable Long id)
    {service.deleteCategoryById(id);
        return ResponseEntity.noContent().build();
    }
}
