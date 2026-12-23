import { useUserProgress } from '../../hooks/useUserProgress';
import { useLanguage } from '../../context/LanguageContext';
import { CATEGORY_CONTENT, MATH_MODULES } from '../../data/categoryContent';
import { LEARNING_CATEGORIES } from '../../data/learningCategories';
import { localizedModuleName, localizedModule } from '../../data/contentI18n';
import { Icon, categoryIcon, moduleIcon } from '../UI/Icon';
import './Category.css';

export const CategoryPage = ({ categoryId, onBack, onNavigate }) => {
  const { progress } = useUserProgress();
  const { t, language } = useLanguage();
  const categoryMeta = LEARNING_CATEGORIES.find(c => c.id === categoryId);
  const isMath = categoryId === 'matematika';
  const content = CATEGORY_CONTENT[categoryId];

  const modules = isMath
    ? Object.entries(MATH_MODULES).map(([id, m]) => ({ id, ...m }))
    : content
      ? Object.entries(content.modules).map(([id, m]) => ({ id, ...m }))
      : [];

  const catProgress = progress?.modules?.[`__category_${categoryId}`] || { lessonsCompleted: [], totalXP: 0 };
  const completedCount = catProgress.lessonsCompleted?.length || 0;

  const meta = isMath
    ? { name: 'Matematika', color: 'var(--color-primary)', description: 'Perkalian, pembagian, pecahan, aljabar, dan latihan interaktif' }
    : content || categoryMeta;

  return (
    <div className="category-page" data-category={categoryId} style={{ '--cat-color': meta.color || 'var(--color-primary)' }}>
      <div className="category-hero">
        <button className="back-btn" onClick={onBack} aria-label={t('category.backAria')}>
          <Icon name="chevronLeft" size={16} /> {t('category.dashboard')}
        </button>
        <div className="category-hero-content">
          <span className="category-hero-icon" aria-hidden="true">
            <Icon name={categoryIcon(categoryId)} size={32} />
          </span>
          <div className="category-hero-text">
            <h1>{meta.name}</h1>
            <p>{meta.description}</p>
          </div>
        </div>
        <div className="category-hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-value">{modules.length}</span>
            <span className="hero-stat-label">{t('category.modules')}</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">{completedCount}</span>
            <span className="hero-stat-label">{t('category.completed')}</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">{catProgress.totalXP || 0}</span>
            <span className="hero-stat-label">{t('category.xp')}</span>
          </div>
        </div>
        <div className="category-hero-progress">
          <div className="category-hero-progress-fill" style={{ width: `${modules.length ? (completedCount / modules.length) * 100 : 0}%` }} />
        </div>
      </div>

      <div className="category-modules">
        <h2>{t('category.section')}</h2>
        <div className="category-module-grid">
          {modules.map((mod) => {
            const modProgress = progress?.modules?.[mod.id];
            const localized = localizedModule(categoryId, mod.id, mod, language);
            const bestScore = modProgress?.quiz?.bestScore || 0;
            const done = bestScore >= 70;
            return (
              <button
                key={mod.id}
                className="category-module-card"
                onClick={() => onNavigate(`lesson-${categoryId}-${mod.id}`)}
              >
                <div className="cmc-top">
                  <span className="cmc-icon" aria-hidden="true">
                    <Icon name={moduleIcon(mod.id)} size={22} />
                  </span>
                  {done && (
                    <span className="cmc-done">
                      <Icon name="check" size={12} strokeWidth={2.6} /> {t('category.done')}
                    </span>
                  )}
                </div>
                <h3>{localizedModuleName(mod.id, localized.name, language)}</h3>
                <p>{localized.desc}</p>
                <div className="cmc-footer">
                  <span className="cmc-score">
                    {modProgress?.quiz?.attempts
                      ? t('category.bestScore', { score: bestScore, attempts: modProgress.quiz.attempts })
                      : t('category.notTried')}
                  </span>
                  <Icon name="arrowRight" size={16} className="cmc-arrow" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
