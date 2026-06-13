package com.example.Expense_Tracker.Service;

import com.example.Expense_Tracker.DTO.Request.IncomeRequestDto;
import com.example.Expense_Tracker.Exception.IncomeNotFoundException;
import com.example.Expense_Tracker.Model.Income;
import com.example.Expense_Tracker.Repository.IncomeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class IncomeService {

    private final IncomeRepository repo;

    public IncomeService(IncomeRepository repo) {
        this.repo = repo;
    }

    public Income createIncome(IncomeRequestDto dto) {
         Income income=new Income();
         income.setAmount(dto.getAmount());
         income.setTitle(dto.getTitle());
         income.setDate(dto.getDate());
         income.setNotes(dto.getNotes());

         return repo.save(income);
    }

    public List<Income> getAllIncomes() {
        List<Income> incomes = repo.findAll();

        if(incomes.isEmpty())
            throw new IncomeNotFoundException("Income Not Found");
        return incomes;
    }

    public Income getIncomeById(Long id)
    {
        return repo.findById(id).orElseThrow(()->(
         new IncomeNotFoundException("Income Not Found")
                ));
    }

    public Income updateIncomeById(Long id, IncomeRequestDto dto) {

        Income income = repo.findById(id)
                .orElseThrow(() ->
                        new IncomeNotFoundException("Income Not Present"));

        income.setNotes(dto.getNotes());
        income.setDate(dto.getDate());
        income.setAmount(dto.getAmount());
        income.setTitle(dto.getTitle());

        return repo.save(income);
    }

    public void deleteIncomeById(Long id) {
        if(!repo.existsById(id)) throw new IncomeNotFoundException("Income Not Present");

        repo.deleteById(id);
    }
}
