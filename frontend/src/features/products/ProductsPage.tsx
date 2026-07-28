import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productApi } from '../../api/productApi';
import { categoryApi } from '../../api/categoryApi';
import { supplierApi } from '../../api/supplierApi';
import { ProductDto } from '../../types';
import { toast } from 'sonner';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { useForm } from 'react-hook-form';

export const ProductsPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductDto | null>(null);
  
  const { register, handleSubmit, reset } = useForm<ProductDto>();

  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: productApi.getAll,
  });

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: categoryApi.getAll,
  });

  const { data: suppliers } = useQuery({
    queryKey: ['suppliers'],
    queryFn: supplierApi.getAll,
  });

  const createMutation = useMutation({
    mutationFn: productApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      toast.success('Product created');
      setIsModalOpen(false);
      reset();
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: ProductDto }) => productApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      toast.success('Product updated');
      setIsModalOpen(false);
      setEditingProduct(null);
      reset();
    }
  });

  const deleteMutation = useMutation({
    mutationFn: productApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      toast.success('Product deleted');
    }
  });

  const onSubmit = (data: ProductDto) => {
    // Convert strings to numbers
    const payload = {
      ...data,
      categoryId: Number(data.categoryId),
      supplierId: Number(data.supplierId),
      unitPrice: Number(data.unitPrice),
      quantityInStock: Number(data.quantityInStock),
      reorderLevel: Number(data.reorderLevel),
    };
    if (editingProduct?.id) {
      updateMutation.mutate({ id: editingProduct.id, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  const openModal = (product?: ProductDto) => {
    if (product) {
      setEditingProduct(product);
      reset(product);
    } else {
      setEditingProduct(null);
      reset({ name: '', sku: '', categoryId: 0, supplierId: 0, unitPrice: 0, quantityInStock: 0, reorderLevel: 0 });
    }
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Products</h1>
        <Button onClick={() => openModal()}>Add Product</Button>
      </div>

      <div className="bg-white rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>SKU</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Reorder</TableHead>
              <TableHead className="w-[150px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow><TableCell colSpan={6} className="text-center">Loading...</TableCell></TableRow>
            ) : products?.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center">No products found</TableCell></TableRow>
            ) : (
              products?.map((prod) => (
                <TableRow key={prod.id}>
                  <TableCell className="font-medium">{prod.sku}</TableCell>
                  <TableCell>{prod.name}</TableCell>
                  <TableCell>${prod.unitPrice.toFixed(2)}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${prod.quantityInStock <= prod.reorderLevel ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                      {prod.quantityInStock}
                    </span>
                  </TableCell>
                  <TableCell>{prod.reorderLevel}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" onClick={() => openModal(prod)}>Edit</Button>
                      <Button variant="destructive" size="sm" onClick={() => {
                        if(confirm('Are you sure?')) deleteMutation.mutate(prod.id!);
                      }}>Delete</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingProduct ? 'Edit Product' : 'Add Product'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2 col-span-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" {...register('name', { required: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sku">SKU</Label>
                <Input id="sku" {...register('sku', { required: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="unitPrice">Price</Label>
                <Input id="unitPrice" type="number" step="0.01" {...register('unitPrice', { required: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="categoryId">Category</Label>
                <select id="categoryId" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" {...register('categoryId', { required: true })}>
                  <option value="">Select...</option>
                  {categories?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="supplierId">Supplier</Label>
                <select id="supplierId" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" {...register('supplierId', { required: true })}>
                  <option value="">Select...</option>
                  {suppliers?.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantityInStock">Initial Stock</Label>
                <Input id="quantityInStock" type="number" {...register('quantityInStock')} disabled={!!editingProduct} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reorderLevel">Reorder Level</Label>
                <Input id="reorderLevel" type="number" {...register('reorderLevel')} />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
