import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Button } from '@/app/components/ui/button';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Badge } from '@/app/components/ui/badge';
import { WalletData, Transaction } from '@/app/types';
import { saveWalletData } from '@/app/utils/storage';
import { ArrowDownCircle, ArrowUpCircle, Wallet as WalletIcon } from 'lucide-react';

interface WalletProps {
  data: WalletData;
  onUpdate: (data: WalletData) => void;
}

export const Wallet: React.FC<WalletProps> = ({ data, onUpdate }) => {
  const [amount, setAmount] = useState<string>('');
  const [method, setMethod] = useState<'deposit' | 'withdraw'>('deposit');
  const [description, setDescription] = useState<string>('');

  const handleTransaction = () => {
    const transactionAmount = parseFloat(amount);
    if (isNaN(transactionAmount) || transactionAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    if (method === 'withdraw' && transactionAmount > data.balance) {
      alert('Insufficient balance');
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      amount: transactionAmount,
      method,
      description: description || undefined,
    };

    const newBalance =
      method === 'deposit'
        ? data.balance + transactionAmount
        : data.balance - transactionAmount;

    const updatedData: WalletData = {
      transactions: [...data.transactions, newTransaction],
      balance: newBalance,
    };

    onUpdate(updatedData);
    saveWalletData(updatedData);
    setAmount('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      {/* Wallet Balance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <WalletIcon className="w-5 h-5" />
            Wallet Balance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">${data.balance.toLocaleString()}</div>
        </CardContent>
      </Card>

      {/* Add Transaction */}
      <Card>
        <CardHeader>
          <CardTitle>New Transaction</CardTitle>
          <CardDescription>Record a deposit or withdrawal</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="method">Method</Label>
              <Select value={method} onValueChange={(value) => setMethod(value as 'deposit' | 'withdraw')}>
                <SelectTrigger id="method">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="deposit">Deposit</SelectItem>
                  <SelectItem value="withdraw">Withdraw</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="description">Description (Optional)</Label>
            <Input
              id="description"
              placeholder="e.g., Profit withdrawal, Initial deposit"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <Button onClick={handleTransaction} className="w-full">
            {method === 'deposit' ? 'Add Deposit' : 'Add Withdrawal'}
          </Button>
        </CardContent>
      </Card>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>
            {data.transactions.length} transaction{data.transactions.length !== 1 ? 's' : ''}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {data.transactions.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No transactions yet</p>
          ) : (
            <div className="space-y-3">
              {data.transactions.slice().reverse().map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    {transaction.method === 'deposit' ? (
                      <ArrowDownCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <ArrowUpCircle className="w-5 h-5 text-red-600" />
                    )}
                    <div>
                      <p className="font-medium">
                        {transaction.method === 'deposit' ? 'Deposit' : 'Withdrawal'}
                      </p>
                      {transaction.description && (
                        <p className="text-xs text-muted-foreground">{transaction.description}</p>
                      )}
                      <p className="text-xs text-muted-foreground">
                        {new Date(transaction.date).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className={`font-bold text-lg ${transaction.method === 'deposit' ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.method === 'deposit' ? '+' : '-'}${transaction.amount.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
