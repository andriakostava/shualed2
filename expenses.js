const express = require("express");

const router = express.Router();

const {
    getExpenses,
    getExpenseById,
    createExpense,
    updateExpense,
    deleteExpense
} = require("../../utils/expenseService");

router.get("/", async (req, res) => {
    const expenses = await getExpenses();

    res.json(expenses);
});

router.get("/:id", async (req, res) => {
    const expense = await getExpenseById(req.params.id);

    if (!expense) {
        return res.status(404).json({
            message: "Not found"
        });
    }

    res.json(expense);
});

router.post("/", async (req, res) => {
    const expense = await createExpense(req.body);

    res.json(expense);
});

router.put("/:id", async (req, res) => {
    const expense = await updateExpense(
        req.params.id,
        req.body
    );

    res.json(expense);
});

router.delete("/:id", async (req, res) => {
    await deleteExpense(req.params.id);

    res.json({
        message: "Deleted"
    });
});

module.exports = router;