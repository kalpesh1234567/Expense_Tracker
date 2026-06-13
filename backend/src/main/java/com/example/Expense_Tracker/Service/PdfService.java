package com.example.Expense_Tracker.Service;

import com.example.Expense_Tracker.Model.Expense;
import com.example.Expense_Tracker.Model.Income;
import com.example.Expense_Tracker.Repository.ExpenseRepository;
import com.example.Expense_Tracker.Repository.IncomeRepository;
import com.lowagie.text.Paragraph;
import org.springframework.stereotype.Service;

import com.lowagie.text.Document;
import com.lowagie.text.DocumentException;
import com.lowagie.text.pdf.PdfWriter;

import java.io.ByteArrayOutputStream;
import java.util.List;

@Service
public class PdfService {

    private final IncomeRepository incomeRepository;
    private final ExpenseRepository expenseRepository;

    public PdfService(
            IncomeRepository incomeRepository,
            ExpenseRepository expenseRepository) {

        this.incomeRepository = incomeRepository;
        this.expenseRepository = expenseRepository;
    }

    public byte[] generateReport() {

        List<Income> incomes = incomeRepository.findAll();
        List<Expense> expenses = expenseRepository.findAll();

        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        Document document = new Document();

        try {
            PdfWriter.getInstance(document, outputStream);

            document.open();

            // Title
            document.add(new Paragraph("Expense Tracker Report"));
            document.add(new Paragraph(" "));

            // Income Section
            document.add(new Paragraph("Income Records"));
            for (Income income : incomes) {
                document.add(
                        new Paragraph(
                                "Title: " + income.getTitle() +
                                        " | Amount: ₹" + income.getAmount() +
                                        " | Date: " + income.getDate()
                        )
                );
            }

            document.add(new Paragraph(" "));

            // Expense Section
            document.add(new Paragraph("Expense Records"));
            for (Expense expense : expenses) {
                document.add(
                        new Paragraph(
                                "Title: " + expense.getTitle() +
                                        " | Amount: ₹" + expense.getAmount() +
                                        " | Category: " + expense.getCategory().getName() +
                                        " | Date: " + expense.getDate()
                        )
                );
            }

            document.close();

        } catch (Exception e) {
            throw new RuntimeException("Error generating PDF", e);
        }

        return outputStream.toByteArray();
    }
}