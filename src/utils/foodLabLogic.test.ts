import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import {
  calculateQuizScore,
  filterProducts,
  formatRupiah,
  getNutritionBreakdown,
  hasAvailableNutrition,
  recommendProducts,
} from './foodLabLogic';

test('formatRupiah formats IDR without decimals', () => {
  const formatted = formatRupiah(15000);
  assert.ok(formatted.includes('15.000'));
  assert.ok(formatted.includes('Rp'));
});

test('filterProducts filters by category and search query across name and ingredients', () => {
  const snacks = filterProducts(PRODUCTS, '', 'Snack');
  assert.equal(snacks.length, 2);

  const byIngredient = filterProducts(PRODUCTS, 'edamame', 'Semua');
  assert.equal(byIngredient.length, 1);
  assert.equal(byIngredient[0].id, 'product-004');

  const noResult = filterProducts(PRODUCTS, 'tidak-ada-produk-ini', 'Semua');
  assert.equal(noResult.length, 0);
});

test('hasAvailableNutrition and getNutritionBreakdown distinguish null values from zero', () => {
  const completeProduct = PRODUCTS.find((p) => p.id === 'product-001');
  const incompleteProduct = PRODUCTS.find((p) => p.id === 'product-006');

  assert.ok(completeProduct);
  assert.ok(incompleteProduct);

  assert.equal(hasAvailableNutrition(completeProduct.nutrition), true);
  assert.equal(hasAvailableNutrition(incompleteProduct.nutrition), false);
  assert.equal(getNutritionBreakdown(incompleteProduct.nutrition), null);
});

test('recommendProducts uses rule-based matching and returns empty for conflicting preferences', () => {
  const highProteinSavory = recommendProducts(PRODUCTS, ['Savory', 'High Protein'], true);
  assert.ok(highProteinSavory.length >= 2);
  assert.ok(highProteinSavory.every((item) => item.reasons.length === 2));

  // No product is both Savory and Sweet at the same time in demo dataset
  const impossibleCombo = recommendProducts(PRODUCTS, ['Savory', 'Sweet'], true);
  assert.equal(impossibleCombo.length, 0);
});

test('calculateQuizScore grades answers accurately', () => {
  const answers: Record<string, number> = {};
  QUIZ_QUESTIONS.forEach((q, idx) => {
    answers[q.id] = idx < 4 ? q.correctIndex : (q.correctIndex + 1) % q.options.length;
  });

  const summary = calculateQuizScore(QUIZ_QUESTIONS, answers);
  assert.equal(summary.correctCount, 4);
  assert.equal(summary.totalQuestions, QUIZ_QUESTIONS.length);
  assert.equal(summary.percentage, 50);
});
