import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Button } from '@/app/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/app/components/ui/alert-dialog';
import { ChallengeTracker } from '@/app/components/ChallengeTracker';
import { Wallet } from '@/app/components/Wallet';
import { generateCertificate } from '@/app/components/CertificateGenerator';
import { ChallengeData, WalletData } from '@/app/types';
import {
  loadChallengeData,
  loadWalletData,
  resetAllData,
  saveChallengeData,
  saveWalletData,
} from '@/app/utils/storage';
import { TrendingUp, Wallet as WalletIcon, RotateCcw } from 'lucide-react';
import { toast, Toaster } from 'sonner';

export default function App() {
  const [challengeData, setChallengeData] = useState<ChallengeData>(() => {
    const saved = loadChallengeData();
    return (
      saved || {
        initialCapital: 5000,
        currentBalance: 5000,
        phase1Target: 8,
        phase2Target: 4,
        phase1Passed: false,
        phase1PassedDate: null,
        phase2Passed: false,
        phase2PassedDate: null,
        challengeStartDate: new Date().toISOString(),
        balanceHistory: [],
      }
    );
  });

  const [walletData, setWalletData] = useState<WalletData>(() => {
    const saved = loadWalletData();
    return (
      saved || {
        transactions: [],
        balance: 0,
      }
    );
  });

  const handleReset = () => {
    resetAllData();
    
    const newChallengeData: ChallengeData = {
      initialCapital: 5000,
      currentBalance: 5000,
      phase1Target: 8,
      phase2Target: 4,
      phase1Passed: false,
      phase1PassedDate: null,
      phase2Passed: false,
      phase2PassedDate: null,
      challengeStartDate: new Date().toISOString(),
      balanceHistory: [],
    };

    const newWalletData: WalletData = {
      transactions: [],
      balance: 0,
    };

    setChallengeData(newChallengeData);
    setWalletData(newWalletData);
    saveChallengeData(newChallengeData);
    saveWalletData(newWalletData);
    
    toast.success('All data has been reset successfully');
  };

  const handleCertificateGenerate = () => {
    try {
      generateCertificate(challengeData);
      toast.success('Certificate generated successfully!');
    } catch (error) {
      toast.error('Failed to generate certificate');
      console.error(error);
    }
  };

  const handleChallengeUpdate = (data: ChallengeData) => {
    setChallengeData(data);
    
    // Show notifications for milestones
    if (data.phase1Passed && !challengeData.phase1Passed) {
      toast.success('🎉 Congratulations! Phase 1 Passed!');
    }
    if (data.phase2Passed && !challengeData.phase2Passed) {
      toast.success('🎉 Amazing! Phase 2 Passed! Challenge Complete!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Toaster position="top-right" />
      
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Trading Challenge Tracker</h1>
              <p className="text-slate-600 mt-1">PropFirm Account Manager</p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="gap-2">
                  <RotateCcw className="w-4 h-4" />
                  Reset All Data
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete all your challenge data, wallet transactions, and
                    progress. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleReset} className="bg-red-600 hover:bg-red-700">
                    Reset Everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="challenge" className="space-y-6">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="challenge" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Challenge
            </TabsTrigger>
            <TabsTrigger value="wallet" className="gap-2">
              <WalletIcon className="w-4 h-4" />
              Wallet
            </TabsTrigger>
          </TabsList>

          <TabsContent value="challenge" className="space-y-6">
            <ChallengeTracker
              data={challengeData}
              onUpdate={handleChallengeUpdate}
              onCertificateGenerate={handleCertificateGenerate}
            />
          </TabsContent>

          <TabsContent value="wallet" className="space-y-6">
            <Wallet data={walletData} onUpdate={setWalletData} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <div className="mt-16 py-6 text-center text-sm text-slate-500 border-t">
        <p>Trading Challenge Tracker - Track your PropFirm challenge progress</p>
      </div>
    </div>
  );
}
