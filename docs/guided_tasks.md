# Chapter 6 – Guided Practical Tasks

This file documents AI-assisted guided tasks from DETZ Global’s Practical Module.

---

## 🧩 Task 1: Generate & Test a Simple API Endpoint

**Goal:** Create an Express route `/api/health` returning `{ status: "healthy" }` and a Jest test for it.

### 🧠 Prompt
> Create an Express GET route at `/api/health` that returns `{ status: "healthy" }`.

### 💻 Code – `api/routes/health.js`
```js
import express from "express";
const router = express.Router();

router.get("/health", (req, res) => {
  res.status(200).json({ status: "healthy" });
});

export default router;
