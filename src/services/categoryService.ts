export interface Category {
  id: string;
  name: string;
  emoji: string;
  cuisine: string;
}

export class CategoryService {
  private static categories: Category[] = [
    { id: '1', name: 'Italiana', emoji: '🍕', cuisine: 'Italiana' },
    { id: '2', name: 'Japonesa', emoji: '🍣', cuisine: 'Japonesa' },
    { id: '3', name: 'Hambúrguer', emoji: '🍔', cuisine: 'Hambúrguer' },
    { id: '4', name: 'Brasileira', emoji: '🇧🇷', cuisine: 'Brasileira' },
    { id: '5', name: 'Churrasco', emoji: '🥩', cuisine: 'Churrasco' },
    { id: '6', name: 'Indiana', emoji: '🍛', cuisine: 'Indiana' },
    { id: '7', name: 'Vegetariana', emoji: '🥗', cuisine: 'Vegetariana' },
    { id: '8', name: 'Vegana', emoji: '🌱', cuisine: 'Vegana' },
    { id: '9', name: 'Mexicana', emoji: '🌮', cuisine: 'Mexicana' },
    { id: '10', name: 'Árabe', emoji: '🥙', cuisine: 'Árabe' },
    { id: '11', name: 'Francesa', emoji: '🇫🇷', cuisine: 'Francesa' },
    { id: '12', name: 'Chinesa', emoji: '🥢', cuisine: 'Chinesa' },
    { id: '13', name: 'Tailandesa', emoji: '🌶️', cuisine: 'Tailandesa' },
    { id: '14', name: 'Peruana', emoji: '🐟', cuisine: 'Peruana' },
    { id: '15', name: 'Café', emoji: '☕', cuisine: 'Café' },
    { id: '16', name: 'Padaria', emoji: '🥖', cuisine: 'Padaria' },
    { id: '17', name: 'Sorveteria', emoji: '🍦', cuisine: 'Sorveteria' },
    { id: '18', name: 'Açaí', emoji: '🍇', cuisine: 'Açaí' },
  ];

  static getCategoriesByCuisines(availableCuisines: string[]): Category[] {
    return this.categories.filter(category => 
      availableCuisines.includes(category.cuisine)
    );
  }

  static getMainCategories(availableCuisines: string[], limit: number = 24): Category[] {
    const availableCategories = this.getCategoriesByCuisines(availableCuisines);
    return availableCategories.slice(0, limit);
  }

  static getPopularSearches(): { id: string; title: string; emoji: string; cuisine?: string }[] {
    return [
      { id: '1', title: 'Pizza', emoji: '🍕', cuisine: 'Italiana' },
      { id: '2', title: 'Sushi', emoji: '🍣', cuisine: 'Japonesa' },
      { id: '3', title: 'Hambúrguer', emoji: '🍔', cuisine: 'Hambúrguer' },
      { id: '4', title: 'Churrasco', emoji: '🥩', cuisine: 'Churrasco' },
      { id: '5', title: 'Comida Saudável', emoji: '🥗', cuisine: 'Vegetariana' },
      { id: '6', title: 'Café da Manhã', emoji: '☕', cuisine: 'Café' },
      { id: '7', title: 'Sobremesas', emoji: '🍦', cuisine: 'Sorveteria' },
      { id: '8', title: 'Comida Árabe', emoji: '🥙', cuisine: 'Árabe' },
    ];
  }
}