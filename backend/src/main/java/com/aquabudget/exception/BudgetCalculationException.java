package com.aquabudget.exception;

public class BudgetCalculationException extends RuntimeException {

    public BudgetCalculationException(String message) {
        super(message);
    }

    public BudgetCalculationException(String message, Throwable cause) {
        super(message, cause);
    }
}
