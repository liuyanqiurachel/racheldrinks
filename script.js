// 应用状态
const appState = {
    currentCategory: 'all',
    currentDrink: null,
    currentTemperature: 'hot'
};

// DOM元素
const elements = {
    categoryTabs: document.getElementById('categoryTabs'),
    drinksContainer: document.getElementById('drinksContainer'),
    modalOverlay: document.getElementById('modalOverlay'),
    drinkModal: document.getElementById('drinkModal'),
    modalClose: document.getElementById('modalClose'),
    modalImage: document.getElementById('modalImage'),
    modalTitle: document.getElementById('modalTitle'),
    modalSubtitle: document.getElementById('modalSubtitle'),
    modalDescription: document.getElementById('modalDescription'),
    modalPrice: document.getElementById('modalPrice'),
    tempTabs: document.getElementById('tempTabs'),
    recipeSection: document.getElementById('recipeSection'),
    recipeIngredients: document.getElementById('recipeIngredients'),
    recipeSteps: document.getElementById('recipeSteps'),
    viewRecipeBtn: document.getElementById('viewRecipeBtn')
};

// 初始化应用
function initApp() {
    renderCategoryTabs();
    renderDrinks();
    attachEventListeners();
}

// 渲染分类标签
function renderCategoryTabs() {
    const tabsHTML = drinksData.categories.map(category => `
        <button 
            class="tab ${category.id === appState.currentCategory ? 'active' : ''}"
            data-category="${category.id}"
        >
            ${category.name}
        </button>
    `).join('');
    
    elements.categoryTabs.innerHTML = tabsHTML;
}

// 渲染饮品列表
function renderDrinks() {
    const categoriesWithDrinks = {};
    
    // 按分类组织饮品
    drinksData.drinks.forEach(drink => {
        if (!categoriesWithDrinks[drink.categoryId]) {
            categoriesWithDrinks[drink.categoryId] = [];
        }
        categoriesWithDrinks[drink.categoryId].push(drink);
    });
    
    // 如果选择了"全部"分类，显示所有分类；否则只显示选中的分类
    const categoriesToShow = appState.currentCategory === 'all' 
        ? drinksData.categories.filter(cat => cat.id !== 'all')
        : drinksData.categories.filter(cat => cat.id === appState.currentCategory);
    
    const sectionsHTML = categoriesToShow.map(category => {
        const drinks = categoriesWithDrinks[category.id] || [];
        
        if (drinks.length === 0) return '';
        
        return `
            <section class="section">
                <h2 class="section-title">${category.name}</h2>
                <div class="drinks-grid">
                    ${drinks.map(drink => createDrinkCard(drink)).join('')}
                </div>
            </section>
        `;
    }).join('');
    
    elements.drinksContainer.innerHTML = sectionsHTML || `
        <div class="empty-state">
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M2 17h20v2H2zm11.84-9.21A2.006 2.006 0 0 0 12 5a2.006 2.006 0 0 0-1.84 2.79L6.5 11.5 12 22l5.5-10.5z"/>
            </svg>
            <p>暂无饮品</p>
        </div>
    `;
}

// 创建饮品卡片
function createDrinkCard(drink) {
    return `
        <div class="drink-card" data-drink-id="${drink.id}">
            <img src="${drink.image}" alt="${drink.title}" class="drink-image">
            <div class="drink-info">
                <div class="drink-header">
                    <div class="drink-subtitle">${drink.subtitle}</div>
                    <h3 class="drink-title">${drink.title}</h3>
                </div>
            </div>
        </div>
    `;
}

// 打开饮品详情弹窗
function openDrinkModal(drinkId) {
    const drink = drinksData.drinks.find(d => d.id === drinkId);
    if (!drink) return;
    
    appState.currentDrink = drink;
    appState.currentTemperature = drink.hasTemperature ? 'hot' : 'iced';
    
    // 设置基本信息
    elements.modalImage.src = drink.image;
    elements.modalImage.alt = drink.title;
    elements.modalTitle.textContent = drink.title;
    elements.modalSubtitle.textContent = drink.subtitle;
    elements.modalDescription.textContent = drink.description;
    elements.modalPrice.textContent = `¥ ${drink.price}`;
    
    // 显示/隐藏温度切换
    if (drink.hasTemperature) {
        elements.tempTabs.style.display = 'flex';
        renderTemperatureTabs();
    } else {
        elements.tempTabs.style.display = 'none';
    }
    
    // 渲染配方
    renderRecipe(drink, appState.currentTemperature);
    
    // 显示弹窗
    elements.modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// 渲染温度标签
function renderTemperatureTabs() {
    const tabsHTML = `
        <button class="temp-tab ${appState.currentTemperature === 'hot' ? 'active' : ''}" data-temp="hot">
            热饮
        </button>
        <button class="temp-tab ${appState.currentTemperature === 'iced' ? 'active' : ''}" data-temp="iced">
            冰饮
        </button>
    `;
    elements.tempTabs.innerHTML = tabsHTML;
}

// 渲染配方信息
function renderRecipe(drink, temperature) {
    const recipe = drink.recipe[temperature];
    
    if (!recipe) {
        elements.recipeSection.style.display = 'none';
        return;
    }
    
    elements.recipeSection.style.display = 'block';
    
    // 渲染原料
    const ingredientsHTML = recipe.ingredients
        .map(ingredient => `<li>${ingredient}</li>`)
        .join('');
    elements.recipeIngredients.innerHTML = ingredientsHTML;
    
    // 渲染步骤
    const stepsHTML = recipe.steps
        .map(step => `<li>${step}</li>`)
        .join('');
    elements.recipeSteps.innerHTML = stepsHTML;
}

// 关闭弹窗
function closeModal() {
    elements.modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    appState.currentDrink = null;
}

// 切换分类
function switchCategory(categoryId) {
    appState.currentCategory = categoryId;
    
    // 更新标签样式
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.category === categoryId);
    });
    
    // 重新渲染饮品列表
    renderDrinks();
}

// 切换温度
function switchTemperature(temperature) {
    appState.currentTemperature = temperature;
    
    // 更新标签样式
    document.querySelectorAll('.temp-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.temp === temperature);
    });
    
    // 重新渲染配方
    if (appState.currentDrink) {
        renderRecipe(appState.currentDrink, temperature);
    }
}

// 添加事件监听
function attachEventListeners() {
    // 分类标签点击
    elements.categoryTabs.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab')) {
            switchCategory(e.target.dataset.category);
        }
    });
    
    // 饮品卡片点击
    elements.drinksContainer.addEventListener('click', (e) => {
        const card = e.target.closest('.drink-card');
        if (card) {
            const drinkId = parseInt(card.dataset.drinkId);
            openDrinkModal(drinkId);
        }
    });
    
    // 关闭弹窗
    elements.modalClose.addEventListener('click', closeModal);
    elements.modalOverlay.addEventListener('click', (e) => {
        if (e.target === elements.modalOverlay) {
            closeModal();
        }
    });
    
    // ESC键关闭弹窗
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && elements.modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
    
    // 温度切换
    elements.tempTabs.addEventListener('click', (e) => {
        if (e.target.classList.contains('temp-tab')) {
            switchTemperature(e.target.dataset.temp);
        }
    });
    
    // 查看配方按钮
    elements.viewRecipeBtn.addEventListener('click', () => {
        // 滚动到配方区域
        elements.recipeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    
    // 阻止弹窗内容滚动穿透
    elements.drinkModal.addEventListener('touchmove', (e) => {
        e.stopPropagation();
    });
}

// 启动应用
document.addEventListener('DOMContentLoaded', initApp);

// 分享功能（可选）
function shareRecipe(drinkId) {
    const drink = drinksData.drinks.find(d => d.id === drinkId);
    if (!drink) return;
    
    const shareData = {
        title: drink.title,
        text: drink.description,
        url: window.location.href
    };
    
    if (navigator.share) {
        navigator.share(shareData)
            .then(() => console.log('分享成功'))
            .catch((error) => console.log('分享失败', error));
    } else {
        // 降级方案：复制链接
        navigator.clipboard.writeText(window.location.href)
            .then(() => alert('链接已复制到剪贴板！'))
            .catch((error) => console.log('复制失败', error));
    }
}

// 导出函数供全局使用
window.shareRecipe = shareRecipe;

