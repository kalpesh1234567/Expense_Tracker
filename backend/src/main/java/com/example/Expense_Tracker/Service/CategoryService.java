    package com.example.Expense_Tracker.Service;

    import com.example.Expense_Tracker.Exception.CategoryNotFoundException;
    import com.example.Expense_Tracker.Model.Category;
    import com.example.Expense_Tracker.Repository.CategoryRepostioy;
    import org.springframework.stereotype.Service;

    import java.util.List;
    import java.util.Optional;

    @Service
    public class CategoryService {

        private final CategoryRepostioy repo;

        public CategoryService(CategoryRepostioy repo) {
            this.repo = repo;
        }

        public Category createCategory(Category c) {
            return repo.save(c);
        }

        public List<Category> getAllCategory() {
           return repo.findAll();
        }

        public Category getCategoryById(Long id) {
            return repo.findById(id).orElseThrow(() -> (
                    new CategoryNotFoundException("category with " + id + "is not found")));
        }

        public Category updateCategoryById(Long id, Category c) {

          Category category= repo.findById(id).orElseThrow(()->(
                  new CategoryNotFoundException("Category Not Found")
                    ));

          category.setName(c.getName());
          category.setColor(c.getColor());

          return repo.save(category);
        }

        public void deleteCategoryById(Long id) {
            if(repo.findById(id).isEmpty())
                throw new CategoryNotFoundException("Category is not found");
            else {
                repo.deleteById(id);
            }
        }
    }
