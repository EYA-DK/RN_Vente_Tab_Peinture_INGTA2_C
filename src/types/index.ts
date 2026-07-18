export interface Category {
  id: number;
  nom: string;
  description: string;
  icone: string;
  couleur: string;
}

export interface Subcategory {
  id: number;
  nom: string;
  description: string;
  icone: string;
  couleur: string;
  category: Category;
}

export interface Product {
  id: number;
  nom: string;
  description: string;
  prix: number;
  imageUrl: string;
  subcategory: Subcategory;
}

export type RootStackParamList = {
  Home: undefined;
  CategoryList: undefined;
  SubcategoryList: {category: Category};
  ProductList: {subcategory: Subcategory};
  Cart: undefined;
};
