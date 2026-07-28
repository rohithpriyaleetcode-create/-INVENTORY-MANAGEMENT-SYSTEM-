import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { stockApi } from '../../api/stockApi';
import { productApi } from '../../api/productApi';
import { StockRequestDto } from '../../types';
import { toast } from 'sonner';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { useForm } from 'react-hook-form';

export const StockPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<'IN' | 'OUT'>('IN');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

  const { register, handleSubmit, reset } = useForm<StockRequestDto>();

  const { data: products } = useQuery({
    queryKey: ['products'],
    queryFn: productApi.getAll,
  });

  const { data: history, isLoading: historyLoading } = useQuery({
    queryKey: ['stockHistory', selectedProductId],
    queryFn: () => stockApi.getHistory(selectedProductId!),
    enabled: !!selectedProductId,
  });

  const stockMutation = useMutation({
    mutationFn: (data: StockRequestDto) => activeTab === 'IN' ? stockApi.stockIn(data) : stockApi.stockOut(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      if (selectedProductId) {
        queryClient.invalidateQueries({ queryKey: ['stockHistory', selectedProductId] });
      }
      toast.success(`Stock ${activeTab === 'IN' ? 'In' : 'Out'} successful`);
      reset();
    }
  });

  const onSubmit = (data: StockRequestDto) => {
    const payload = {
      ...data,
      productId: Number(data.productId),
      quantity: Number(data.quantity)
    };
    stockMutation.mutate(payload);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Stock Operations</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Form Card */}
        <Card>
          <CardHeader>
            <div className="flex space-x-4 mb-4">
              <Button 
                variant={activeTab === 'IN' ? 'default' : 'outline'} 
                onClick={() => setActiveTab('IN')}
                className={activeTab === 'IN' ? 'bg-green-600 hover:bg-green-700 text-white' : ''}
              >
                Stock In
              </Button>
              <Button 
                variant={activeTab === 'OUT' ? 'default' : 'outline'} 
                onClick={() => setActiveTab('OUT')}
                className={activeTab === 'OUT' ? 'bg-red-600 hover:bg-red-700 text-white' : ''}
              >
                Stock Out
              </Button>
            </div>
            <CardTitle>{activeTab === 'IN' ? 'Record Stock In' : 'Record Stock Out'}</CardTitle>
            <CardDescription>Update inventory levels manually.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="productId">Product</Label>
                <select 
                  id="productId" 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" 
                  {...register('productId', { required: true })}
                  onChange={(e) => setSelectedProductId(Number(e.target.value))}
                >
                  <option value="">Select a product...</option>
                  {products?.map(p => <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input id="quantity" type="number" min="1" {...register('quantity', { required: true, min: 1 })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="remarks">Remarks (Optional)</Label>
                <Input id="remarks" {...register('remarks')} />
              </div>
              <Button type="submit" className={`w-full ${activeTab === 'IN' ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-red-600 hover:bg-red-700 text-white'}`}>
                Confirm {activeTab === 'IN' ? 'Stock In' : 'Stock Out'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* History Card */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>
              {selectedProductId ? 'Showing history for selected product.' : 'Select a product to view history.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedProductId ? (
              <div className="overflow-auto max-h-[400px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Remarks</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {historyLoading ? (
                      <TableRow><TableCell colSpan={4} className="text-center">Loading...</TableCell></TableRow>
                    ) : history?.length === 0 ? (
                      <TableRow><TableCell colSpan={4} className="text-center">No transactions found</TableCell></TableRow>
                    ) : (
                      history?.map((tx) => (
                        <TableRow key={tx.id}>
                          <TableCell>
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${tx.transactionType === 'IN' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {tx.transactionType}
                            </span>
                          </TableCell>
                          <TableCell>{tx.quantity}</TableCell>
                          <TableCell>{new Date(tx.transactionDate).toLocaleString()}</TableCell>
                          <TableCell>{tx.remarks || '-'}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="flex h-[200px] items-center justify-center text-slate-400">
                Please select a product from the left.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
