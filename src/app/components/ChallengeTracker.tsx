import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Button } from '@/app/components/ui/button';
import { Label } from '@/app/components/ui/label';
import { Progress } from '@/app/components/ui/progress';
import { Badge } from '@/app/components/ui/badge';
import { ChallengeData, BalanceEntry } from '@/app/types';
import { saveChallengeData } from '@/app/utils/storage';
import { Check, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface ChallengeTrackerProps {
  data: ChallengeData;
  onUpdate: (data: ChallengeData) => void;
  onCertificateGenerate: () => void;
}

export const ChallengeTracker: React.FC<ChallengeTrackerProps> = ({
  data,
  onUpdate,
  onCertificateGenerate,
}) => {
  const [newBalance, setNewBalance] = useState<string>('');

  const handleUpdateBalance = () => {
    const balance = parseFloat(newBalance);
    if (isNaN(balance) || balance <= 0) {
      alert('Please enter a valid balance');
      return;
    }

    const profitLoss = balance - data.currentBalance;
    const totalProfit = balance - data.initialCapital;
    const profitPercentage = (totalProfit / data.initialCapital) * 100;

    const newEntry: BalanceEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      balance,
      profitLoss,
    };

    const updatedData = {
      ...data,
      currentBalance: balance,
      balanceHistory: [...data.balanceHistory, newEntry],
    };

    // Check phase 1
    if (!updatedData.phase1Passed && profitPercentage >= updatedData.phase1Target) {
      updatedData.phase1Passed = true;
      updatedData.phase1PassedDate = new Date().toISOString();
    }

    // Check phase 2 (only if phase 1 is passed)
    if (
      updatedData.phase1Passed &&
      !updatedData.phase2Passed &&
      profitPercentage >= updatedData.phase1Target + updatedData.phase2Target
    ) {
      updatedData.phase2Passed = true;
      updatedData.phase2PassedDate = new Date().toISOString();
    }

    onUpdate(updatedData);
    saveChallengeData(updatedData);
    setNewBalance('');
  };

  const totalProfit = data.currentBalance - data.initialCapital;
  const profitPercentage = (totalProfit / data.initialCapital) * 100;
  const phase1Progress = Math.min((profitPercentage / data.phase1Target) * 100, 100);
  const phase2Progress = data.phase1Passed
    ? Math.min(
        ((profitPercentage - data.phase1Target) / data.phase2Target) * 100,
        100
      )
    : 0;

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Current Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${data.currentBalance.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Initial: ${data.initialCapital.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Profit/Loss</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold flex items-center gap-2 ${totalProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {totalProfit >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
              ${Math.abs(totalProfit).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {profitPercentage.toFixed(2)}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Challenge Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {data.phase2Passed ? (
                <Badge className="bg-green-600">Challenge Completed!</Badge>
              ) : data.phase1Passed ? (
                <Badge className="bg-blue-600">Phase 1 Passed</Badge>
              ) : (
                <Badge variant="secondary">In Progress</Badge>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Phase Progress */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Phase 1
              {data.phase1Passed && <Check className="w-5 h-5 text-green-600" />}
            </CardTitle>
            <CardDescription>Target: {data.phase1Target}% profit</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span className="font-medium">{Math.min(profitPercentage, data.phase1Target).toFixed(2)}% / {data.phase1Target}%</span>
              </div>
              <Progress value={phase1Progress} className="h-2" />
            </div>
            {data.phase1Passed && data.phase1PassedDate && (
              <p className="text-xs text-muted-foreground">
                Passed on {new Date(data.phase1PassedDate).toLocaleDateString()}
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Phase 2
              {data.phase2Passed && <Check className="w-5 h-5 text-green-600" />}
            </CardTitle>
            <CardDescription>Target: {data.phase2Target}% profit (after Phase 1)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span className="font-medium">
                  {data.phase1Passed
                    ? `${Math.min(Math.max(profitPercentage - data.phase1Target, 0), data.phase2Target).toFixed(2)}% / ${data.phase2Target}%`
                    : 'Complete Phase 1 first'}
                </span>
              </div>
              <Progress value={phase2Progress} className="h-2" />
            </div>
            {data.phase2Passed && data.phase2PassedDate && (
              <p className="text-xs text-muted-foreground">
                Passed on {new Date(data.phase2PassedDate).toLocaleDateString()}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Update Balance */}
      <Card>
        <CardHeader>
          <CardTitle>Update Account Balance</CardTitle>
          <CardDescription>Enter your current account balance from MT5</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="balance">Current Balance</Label>
              <Input
                id="balance"
                type="number"
                step="0.01"
                placeholder="Enter balance"
                value={newBalance}
                onChange={(e) => setNewBalance(e.target.value)}
              />
            </div>
            <div className="flex items-end">
              <Button onClick={handleUpdateBalance}>Update Balance</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Certificate Button */}
      {data.phase2Passed && (
        <Card className="border-green-600 bg-green-50">
          <CardHeader>
            <CardTitle className="text-green-900">Congratulations!</CardTitle>
            <CardDescription className="text-green-800">
              You have completed the trading challenge
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={onCertificateGenerate} className="bg-green-600 hover:bg-green-700">
              Download Certificate
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Recent Updates */}
      {data.balanceHistory.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Balance Updates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {data.balanceHistory.slice(-5).reverse().map((entry) => (
                <div key={entry.id} className="flex justify-between items-center py-2 border-b last:border-0">
                  <div>
                    <p className="text-sm font-medium">${entry.balance.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(entry.date).toLocaleString()}
                    </p>
                  </div>
                  <div className={`text-sm font-medium ${entry.profitLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {entry.profitLoss >= 0 ? '+' : ''}${entry.profitLoss.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
