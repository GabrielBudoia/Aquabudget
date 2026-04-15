package com.aquabudget.service.export;

import com.aquabudget.model.Budget;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class BudgetExportService {

    private final PdfExportService pdfExportService;
    private final ExcelExportService excelExportService;

    public byte[] exportPdf(Budget budget) {
        return pdfExportService.generate(budget);
    }

    public byte[] exportExcel(Budget budget) {
        return excelExportService.generate(budget);
    }
}
