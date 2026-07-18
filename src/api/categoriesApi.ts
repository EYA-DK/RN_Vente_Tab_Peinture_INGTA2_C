import axios from 'axios';
import {Category, Subcategory, Product} from '../types';

const BASE_URL = 'http://10.0.2.2:8080/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {'Content-Type': 'application/json'},
});

export const fetchCategories = async (): Promise<Category[]> => {
  const response = await api.get<Category[]>('/categories');
  return response.data;
};

export const fetchCategoryById = async (id: number): Promise<Category> => {
  const response = await api.get<Category>(`/categories/${id}`);
  return response.data;
};

export const fetchSubcategoriesByCategoryId = async (
  categoryId: number,
): Promise<Subcategory[]> => {
  const response = await api.get<Subcategory[]>(
    `/categories/${categoryId}/subcategories`,
  );
  return response.data;
};

export const fetchProductsBySubcategoryId = async (
  subcategoryId: number,
): Promise<Product[]> => {
  const response = await api.get<Product[]>(
    `/subcategories/${subcategoryId}/products`,
  );
  return response.data;
};
