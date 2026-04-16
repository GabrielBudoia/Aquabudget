package com.aquabudget.service.export;

import com.aquabudget.model.Budget;
import com.aquabudget.model.BudgetLine;
import com.openhtmltopdf.pdfboxout.PdfRendererBuilder;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

import java.io.ByteArrayOutputStream;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.format.DateTimeFormatter;

@Service
public class PdfExportService {

    private static final Logger log = LoggerFactory.getLogger(PdfExportService.class);
    private final TemplateEngine templateEngine;

    public PdfExportService(TemplateEngine templateEngine) {
        this.templateEngine = templateEngine;
    }

    public byte[] generate(Budget budget) {
        log.info("[INFO] A gerar relatório PDF para projeto: {}", budget.getProject().getName());

        Context context = new Context();
        context.setVariable("project", budget.getProject());
        context.setVariable("budget", budget);
        context.setVariable("lines", budget.getLines());
        context.setVariable("contingencyAmount", calculateContingencyAmount(budget));
        context.setVariable("dateFormatted",
                budget.getCalculatedAt().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")));

        String html = templateEngine.process("budget-report", context);

        try (ByteArrayOutputStream os = new ByteArrayOutputStream()) {
            PdfRendererBuilder builder = new PdfRendererBuilder();
            builder.useFastMode();
            builder.withHtmlContent(html, null);
            builder.toStream(os);
            builder.run();

            log.info("[INFO] Relatório PDF gerado com sucesso");
            return os.toByteArray();
        } catch (Exception e) {
            log.error("[ERRO] Falha ao gerar PDF", e);
            throw new RuntimeException("Failed to generate PDF report", e);
        }
    }

    private BigDecimal calculateContingencyAmount(Budget budget) {
        return budget.getTotalCapex()
                .multiply(budget.getContingencyPercent())
                .divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);
    }
}
