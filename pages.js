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
    let expenses = await getExpenses();

    const category = req.query.category;

    if (category) {
        expenses = expenses.filter(
            expense =>
                expense.category
                    .toLowerCase()
                    .includes(category.toLowerCase())
        );
    }

    res.render("index", {
        expenses
    });
});

router.get("/create", (req, res) => {
    res.render("create");
});

router.post("/create", async (req, res) => {
    await createExpense(req.body);

    res.redirect("/");
});

router.get("/expenses/:id", async (req, res) => {
    const expense = await getExpenseById(
        req.params.id
    );

    res.render("details", {
        expense
    });
});

router.get("/edit/:id", async (req, res) => {
    const expense = await getExpenseById(
        req.params.id
    );

    res.render("edit", {
        expense
    });
});

router.post("/edit/:id", async (req, res) => {
    await updateExpense(
        req.params.id,
        req.body
    );

    res.redirect("/");
});

router.post("/delete/:id", async (req, res) => {
    await deleteExpense(req.params.id);

    res.redirect("/");
});

module.exports = router;