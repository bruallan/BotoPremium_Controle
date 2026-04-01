import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if ((username === 'bruno' && password === '123456') || (username === 'admin' && password === '123456')) {
      onLogin();
    } else {
      setError('Credenciais inválidas. Tente novamente.');
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-gold-200 shadow-xl bg-white">
        <CardHeader className="space-y-3 text-center pb-6">
          <div className="mx-auto w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center text-white mb-2 shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
          <CardTitle className="text-3xl font-serif text-stone-800 tracking-tight">Botopremium</CardTitle>
          <CardDescription className="text-stone-500 font-sans">
            Acesse o Painel Operacional
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-stone-700">Usuário</Label>
              <Input 
                id="username" 
                type="text" 
                placeholder="Digite seu usuário" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="border-stone-200 focus-visible:ring-gold-500"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-stone-700">Senha</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-stone-200 focus-visible:ring-gold-500"
              />
            </div>
            
            {error && (
              <p className="text-sm text-red-500 font-medium text-center">{error}</p>
            )}

            <Button type="submit" className="w-full bg-gold-500 hover:bg-gold-600 text-white font-medium shadow-md transition-colors">
              Entrar no Painel
            </Button>
          </form>
          
          <div className="mt-8 text-center text-xs text-stone-400">
            <p>Dica de acesso:</p>
            <p>bruno / 123456 ou admin / 123456</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
