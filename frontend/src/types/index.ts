export interface ProductDto {
  id?: number;
  name: string;
  sku: string;
  categoryId: number;
  supplierId: number;
  unitPrice: number;
  quantityInStock: number;
  reorderLevel: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoryDto { 
  id?: number; 
  name: string; 
  description?: string; 
}

export interface SupplierDto { 
  id?: number; 
  name: string; 
  contact?: string; 
  email?: string; 
  address?: string; 
}

export interface StockRequestDto { 
  productId: number; 
  quantity: number; 
  remarks?: string; 
}

export interface StockTransactionDto {
  id: number; 
  productId: number; 
  transactionType: "IN" | "OUT";
  quantity: number; 
  remarks?: string; 
  transactionDate: string;
}

export interface DashboardDto {
  totalProducts: number; 
  totalCategories: number; 
  totalSuppliers: number;
  totalStockValue: number; 
  recentTransactions: StockTransactionDto[];
}

export type Role = "ROLE_ADMIN" | "ROLE_MANAGER" | "ROLE_STAFF";
