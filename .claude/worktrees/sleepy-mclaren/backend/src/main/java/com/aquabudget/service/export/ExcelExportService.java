package com.aquabudget.service.export;

import com.aquabudget.model.Budget;
import com.aquabudget.model.BudgetLine;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.math.BigDecimal;
import java.math.RoundingMode;

@Service
public class ExcelExportService {

    private static final Logger log = LoggerFactory.getLogger(ExcelExportService.class);

    public byte[] generate(Budget budget) {
        log.info("[INFO] A gerar relatório Excel para projeto: {}", budget.getProject().getName());

        try (XSSFWorkbook workbook = new XSSFWorkbook()) {
            CellStyle headerStyle = createHeaderStyle(workbook);
            CellStyle currencyStyle = createCurrencyStyle(workbook);

            createSummarySheet(workbook, budget, headerStyle, currencyStyle);
            createCapexDetailSheet(workbook, budget, headerStyle, currencyStyle);
            createOpexDetailSheet(workbook, budget, headerStyle, currencyStyle);

            ByteArrayOutputStream os = new ByteArrayOutputStream();
            workbook.write(os);

            log.info("[INFO] Relatório Excel gerado com sucesso");
            return os.toByteArray();
        } catch (Exception e) {
            log.error("[ERRO] Falha ao gerar Excel", e);
            throw new RuntimeException("Failed to generate Excel report", e);
        }
    }

    private void createSummarySheet(XSSFWorkbook workbook, Budget budget,
                                     CellStyle headerStyle, CellStyle currencyStyle) {
        Sheet sheet = workbook.createSheet("Summary");

        int row = 0;
        row = addHeaderRow(sheet, row, headerStyle, "AquaBudget - Project Summary");
        row++;

        row = addLabelValue(sheet, row, "Project Name", budget.getProject().getName());
        row = addLabelValue(sheet, row, "Project Type", budget.getProject().getProjectType().name());
        row = addLabelValue(sheet, row, "Location", budget.getProject().getLocation());
        row = addLabelValue(sheet, row, "Capacity (m³/day)",
                budget.getProject().getCapacityM3PerDay().toPlainString());
        row = addLabelValue(sheet, row, "Water Source",
                budget.getProject().getWaterSource().getSourceType().name());
        row++;

        row = addLabelCurrency(sheet, row, "Total CAPEX", budget.getTotalCapex(), currencyStyle);
        row = addLabelCurrency(sheet, row, "Contingency (" + budget.getContingencyPercent() + "%)",
                calculateContingencyAmount(budget), currencyStyle);
        row = addLabelCurrency(sheet, row, "Grand Total (CAPEX + Contingency)",
                budget.getGrandTotal(), currencyStyle);
        row++;
        row = addLabelCurrency(sheet, row, "Annual OPEX", budget.getTotalOpex(), currencyStyle);

        if (budget.getTotalCapex().compareTo(BigDecimal.ZERO) > 0) {
            BigDecimal ratio = budget.getTotalOpex()
                    .divide(budget.getTotalCapex(), 4, RoundingMode.HALF_UP)
                    .multiply(new BigDecimal("100"))
                    .setScale(2, RoundingMode.HALF_UP);
            addLabelValue(sheet, row, "OPEX/CAPEX Ratio", ratio + "%");
        }

        sheet.autoSizeColumn(0);
        sheet.autoSizeColumn(1);
    }

    private void createCapexDetailSheet(XSSFWorkbook workbook, Budget budget,
                                         CellStyle headerStyle, CellStyle currencyStyle) {
        Sheet sheet = workbook.createSheet("CAPEX Detail");

        Row header = sheet.createRow(0);
        String[] cols = {"Technology", "Category", "Quantity (m³/day)", "Unit Cost ($/m³/day)", "Subtotal ($)"};
        for (int i = 0; i < cols.length; i++) {
            Cell cell = header.createCell(i);
            cell.setCellValue(cols[i]);
            cell.setCellStyle(headerStyle);
        }

        int rowNum = 1;
        for (BudgetLine line : budget.getLines()) {
            Row row = sheet.createRow(rowNum++);
            row.createCell(0).setCellValue(line.getTechnology().getName());
            row.createCell(1).setCellValue(line.getTechnology().getCategory().name());
            row.createCell(2).setCellValue(line.getQuantity().doubleValue());

            Cell unitCell = row.createCell(3);
            unitCell.setCellValue(line.getUnitCost().doubleValue());
            unitCell.setCellStyle(currencyStyle);

            Cell subtotalCell = row.createCell(4);
            subtotalCell.setCellValue(line.getSubtotal().doubleValue());
            subtotalCell.setCellStyle(currencyStyle);
        }

        for (int i = 0; i < cols.length; i++) sheet.autoSizeColumn(i);
    }

    private void createOpexDetailSheet(XSSFWorkbook workbook, Budget budget,
                                        CellStyle headerStyle, CellStyle currencyStyle) {
        Sheet sheet = workbook.createSheet("OPEX Detail");

        Row header = sheet.createRow(0);
        String[] cols = {"Technology", "Category", "Annual OPEX ($)"};
        for (int i = 0; i < cols.length; i++) {
            Cell cell = header.createCell(i);
            cell.setCellValue(cols[i]);
            cell.setCellStyle(headerStyle);
        }

        int rowNum = 1;
        for (BudgetLine line : budget.getLines()) {
            Row row = sheet.createRow(rowNum++);
            row.createCell(0).setCellValue(line.getTechnology().getName());
            row.createCell(1).setCellValue(line.getTechnology().getCategory().name());

            Cell opexCell = row.createCell(2);
            opexCell.setCellValue(line.getAnnualOpex().doubleValue());
            opexCell.setCellStyle(currencyStyle);
        }

        for (int i = 0; i < cols.length; i++) sheet.autoSizeColumn(i);
    }

    private CellStyle createHeaderStyle(Workbook workbook) {
        CellStyle style = workbook.createCellStyle();
        Font font = workbook.createFont();
        font.setBold(true);
        style.setFont(font);
        style.setFillForegroundColor(IndexedColors.LIGHT_CORNFLOWER_BLUE.getIndex());
        style.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        return style;
    }

    private CellStyle createCurrencyStyle(Workbook workbook) {
        CellStyle style = workbook.createCellStyle();
        DataFormat format = workbook.createDataFormat();
        style.setDataFormat(format.getFormat("$#,##0.00"));
        return style;
    }

    private int addHeaderRow(Sheet sheet, int rowNum, CellStyle style, String title) {
        Row row = sheet.createRow(rowNum);
        Cell cell = row.createCell(0);
        cell.setCellValue(title);
        cell.setCellStyle(style);
        return rowNum + 1;
    }

    private int addLabelValue(Sheet sheet, int rowNum, String label, String value) {
        Row row = sheet.createRow(rowNum);
        row.createCell(0).setCellValue(label);
        row.createCell(1).setCellValue(value != null ? value : "N/A");
        return rowNum + 1;
    }

    private int addLabelCurrency(Sheet sheet, int rowNum, String label,
                                  BigDecimal value, CellStyle currencyStyle) {
        Row row = sheet.createRow(rowNum);
        row.createCell(0).setCellValue(label);
        Cell valueCell = row.createCell(1);
        valueCell.setCellValue(value != null ? value.doubleValue() : 0);
        valueCell.setCellStyle(currencyStyle);
        return rowNum + 1;
    }

    private BigDecimal calculateContingencyAmount(Budget budget) {
        return budget.getTotalCapex()
                .multiply(budget.getContingencyPercent())
                .divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);
    }
}
