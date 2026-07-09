const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "../data/expenses.json");

async function getExpenses() {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
}

async function saveExpenses(expenses) {
    await fs.writeFile(
        filePath,
        JSON.stringify(expenses, null, 2)
    );
}

async function getExpenseById(id) {
    const expenses = await getExpenses();

    return expenses.find(
        expense => expense.id === Number(id)
    );
}

async function createExpense(expense) {
    const expenses = await getExpenses();

    const newExpense = {
        id: Date.now(),
        ...expense
    };

    expenses.push(newExpense);

    await saveExpenses(expenses);

    return newExpense;
}

async function updateExpense(id, data) {
    const expenses = await getExpenses();

    const index = expenses.findIndex(
        expense => expense.id === Number(id)
    );

    if (index === -1) return null;

    expenses[index] = {
        ...expenses[index],
        ...data
    };

    await saveExpenses(expenses);

    return expenses[index];
}

async function deleteExpense(id) {
    const expenses = await getExpenses();

    const filtered = expenses.filter(
        expense => expense.id !== Number(id)
    );

    await saveExpenses(filtered);
}

module.exports = {
    getExpenses,
    getExpenseById,
    createExpense,
    updateExpense,
    deleteExpense
};