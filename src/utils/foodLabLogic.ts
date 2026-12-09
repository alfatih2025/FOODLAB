import {
  PreferenceTag,
  Product,
  ProductCategory,
  ProductNutrition,
} from '../data/products';
import { QuizQuestion } from '../data/quizQuestions';

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function filterProducts(
  products: Product[],
  searchQuery: string,
  selectedCategory: ProductCategory | 'Semua'
): Product[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'Semua' || product.category === selectedCategory;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const inName = product.name.toLowerCase().includes(normalizedQuery);
    const inDescription = product.description.toLowerCase().includes(normalizedQuery);
    const inCategory = product.category.toLowerCase().includes(normalizedQuery);
    const inIngredients = product.ingredients.some((ing) =>
      ing.name.toLowerCase().includes(normalizedQuery)
    );
    const inTags = product.tags.some((tag) =>
      tag.toLowerCase().includes(normalizedQuery)
    );

    return inName || inDescription || inCategory || inIngredients || inTags;
  });
}

export function hasAvailableNutrition(nutrition: ProductNutrition): boolean {
  return (
    nutrition.calories !== null ||
    nutrition.protein !== null ||
    nutrition.carbohydrates !== null ||
    nutrition.fat !== null ||
    nutrition.sugar !== null
  );
}

export interface MacroSlice {
  name: string;
  grams: number;
  kcalEstimate: number;
  color: string;
}

export function getNutritionBreakdown(nutrition: ProductNutrition): MacroSlice[] | null {
  if (!hasAvailableNutrition(nutrition)) {
    return null;
  }

  const slices: MacroSlice[] = [];
  if (nutrition.protein !== null && nutrition.protein > 0) {
    slices.push({
      name: 'Protein',
      grams: nutrition.protein,
      kcalEstimate: Math.round(nutrition.protein * 4),
      color: '#059669',
    });
  }
  if (nutrition.carbohydrates !== null && nutrition.carbohydrates > 0) {
    slices.push({
      name: 'Karbohidrat',
      grams: nutrition.carbohydrates,
      kcalEstimate: Math.round(nutrition.carbohydrates * 4),
      color: '#064E3B',
    });
  }
  if (nutrition.fat !== null && nutrition.fat > 0) {
    slices.push({
      name: 'Lemak',
      grams: nutrition.fat,
      kcalEstimate: Math.round(nutrition.fat * 9),
      color: '#A3E635',
    });
  }

  return slices;
}

export interface RecommendationResult {
  product: Product;
  matchedPreferences: PreferenceTag[];
  reasons: string[];
  matchScore: number;
}

function matchesSinglePreference(
  product: Product,
  pref: PreferenceTag
): { matched: boolean; reason: string } {
  const { tags, nutrition } = product;

  switch (pref) {
    case 'Sweet': {
      const matched = tags.includes('Sweet');
      return {
        matched,
        reason: matched
          ? nutrition.sugar !== null
            ? `Profil rasa manis alami (estimasi gula ${nutrition.sugar} g per porsi).`
            : 'Memiliki profil rasa manis sesuai karakteristik bahan.'
          : '',
      };
    }
    case 'Savory': {
      const matched = tags.includes('Savory');
      return {
        matched,
        reason: matched
          ? 'Memiliki profil rasa gurih/savory dari bumbu dan proses pengolahan.'
          : '',
      };
    }
    case 'High Protein': {
      const hasHighProteinData =
        nutrition.protein !== null && nutrition.protein >= 10;
      const matched = tags.includes('High Protein') || hasHighProteinData;
      return {
        matched,
        reason: matched
          ? nutrition.protein !== null
            ? `Estimasi protein tinggi (${nutrition.protein} g per porsi).`
            : 'Dikategorikan tinggi protein berdasarkan komposisi bahan utamanya.'
          : '',
      };
    }
    case 'Lower Calorie': {
      const hasLowCalorieData =
        nutrition.calories !== null && nutrition.calories <= 180;
      const matched =
        (tags.includes('Lower Calorie') &&
          (nutrition.calories === null || nutrition.calories <= 180)) ||
        hasLowCalorieData;
      return {
        matched,
        reason: matched
          ? nutrition.calories !== null
            ? `Estimasi energi lebih ringan (${nutrition.calories} kkal per porsi).`
            : 'Diposisikan sebagai opsi berkalori lebih ringan (data nutrisi lengkap belum tersedia).'
          : '',
      };
    }
    case 'Filling Food': {
      const hasFillingData =
        nutrition.calories !== null &&
        nutrition.calories >= 250 &&
        (nutrition.protein === null || nutrition.protein >= 8);
      const matched = tags.includes('Filling Food') || hasFillingData;
      return {
        matched,
        reason: matched
          ? nutrition.calories !== null
            ? `Porsi mengenyangkan dengan estimasi ${nutrition.calories} kkal dan serat/protein pendukung.`
            : 'Komposisi bahan padat dirancang untuk memberi rasa kenyang lebih lama.'
          : '',
      };
    }
  }
}

export function recommendProducts(
  products: Product[],
  selectedPreferences: PreferenceTag[],
  matchAll = true
): RecommendationResult[] {
  if (selectedPreferences.length === 0) {
    return [];
  }

  const results: RecommendationResult[] = [];

  for (const product of products) {
    const matchedPreferences: PreferenceTag[] = [];
    const reasons: string[] = [];

    for (const pref of selectedPreferences) {
      const check = matchesSinglePreference(product, pref);
      if (check.matched) {
        matchedPreferences.push(pref);
        if (check.reason) {
          reasons.push(check.reason);
        }
      }
    }

    const qualifies = matchAll
      ? matchedPreferences.length === selectedPreferences.length
      : matchedPreferences.length > 0;

    if (qualifies) {
      results.push({
        product,
        matchedPreferences,
        reasons,
        matchScore: matchedPreferences.length,
      });
    }
  }

  return results.sort((a, b) => b.matchScore - a.matchScore);
}

export interface QuizScoreSummary {
  correctCount: number;
  totalQuestions: number;
  percentage: number;
}

export function calculateQuizScore(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>
): QuizScoreSummary {
  const totalQuestions = questions.length;
  if (totalQuestions === 0) {
    return { correctCount: 0, totalQuestions: 0, percentage: 0 };
  }

  let correctCount = 0;
  for (const q of questions) {
    if (selectedAnswers[q.id] === q.correctIndex) {
      correctCount += 1;
    }
  }

  return {
    correctCount,
    totalQuestions,
    percentage: Math.round((correctCount / totalQuestions) * 100),
  };
}
