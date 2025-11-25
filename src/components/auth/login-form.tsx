'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MOCK_USERS } from '@/lib/data';
import { useLanguage } from '@/contexts/language-context';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<'quick' | 'secure'>('quick');
  const [aadhaar, setAadhaar] = useState('');
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [secureLoading, setSecureLoading] = useState(false);
  const [secureUserEmail, setSecureUserEmail] = useState<string | null>(null);
  const [otpTimer, setOtpTimer] = useState(0);
  const router = useRouter();
  const { login } = useAuth();
  const { toast } = useToast();
  const { t } = useLanguage();

  useEffect(() => {
    if (otpTimer <= 0) return;
    const timer = setInterval(() => {
      setOtpTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [otpTimer]);

  const formatAadhaar = (value: string) =>
    value.replace(/\D/g, '').slice(0, 12).replace(/(\d{4})(?=\d)/g, '$1 ');

  const formatPhone = (value: string) => value.replace(/\D/g, '').slice(0, 10);

  const findUserByGovId = () => {
    const normalizedAadhaar = aadhaar.replace(/\s+/g, '');
    const normalizedPhone = phone.replace(/\D/g, '');
    return MOCK_USERS.find(
      (user) =>
        user.aadhaar.replace(/\s+/g, '') === normalizedAadhaar ||
        user.phone.replace(/\D/g, '') === normalizedPhone
    );
  };

  const handleQuickLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    const success = await login(email);

    if (success) {
      toast({
        title: 'Login Successful',
        description: 'Redirecting to your dashboard...',
      });
      router.push('/dashboard');
    } else {
      toast({
        title: 'Login Failed',
        description: 'Invalid email. Please try again with a mock user email.',
        variant: 'destructive',
      });
      setIsLoading(false);
    }
  };

  const handleSendOtp = () => {
    const matchedUser = findUserByGovId();
    if (!matchedUser) {
      toast({
        title: 'Profile Not Found',
        description: 'Enter a valid Aadhaar or phone linked to our demo users.',
        variant: 'destructive',
      });
      return;
    }
    setOtpSent(true);
    setOtpTimer(45);
    setSecureUserEmail(matchedUser.email);
    toast({
      title: 'OTP sent',
      description: `6-digit OTP sent to ${matchedUser.phone}`,
    });
  };

  const handleSecureSubmit = async () => {
    if (!secureUserEmail) {
      toast({
        title: 'Identity missing',
        description: 'Please send OTP after entering Aadhaar/phone.',
        variant: 'destructive',
      });
      return;
    }
    if (otpCode.length !== 6) {
      toast({
        title: 'Invalid OTP',
        description: 'Enter the 6-digit OTP sent to your phone.',
        variant: 'destructive',
      });
      return;
    }
    if (otpCode !== '123456') {
      toast({
        title: 'Incorrect OTP',
        description: 'Use demo OTP 123456 for prototype access.',
        variant: 'destructive',
      });
      return;
    }
    setSecureLoading(true);
    const success = await login(secureUserEmail);
    if (success) {
      toast({
        title: 'Identity Verified',
        description: 'Redirecting to your dashboard...',
      });
      router.push('/dashboard');
    } else {
      toast({
        title: 'Login Failed',
        description: 'Unexpected error logging into the prototype.',
        variant: 'destructive',
      });
      setSecureLoading(false);
    }
  };

  return (
    <Tabs value={mode} onValueChange={(value) => setMode(value as 'quick' | 'secure')}>
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="quick">Quick Login</TabsTrigger>
        <TabsTrigger value="secure">Secure Aadhaar/OTP</TabsTrigger>
      </TabsList>
      <TabsContent value="quick" className="mt-4">
        <form onSubmit={handleQuickLogin} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Select a Profile to Login</Label>
            <Select onValueChange={setEmail} value={email}>
              <SelectTrigger>
                <SelectValue placeholder="Select a user to log in" />
              </SelectTrigger>
              <SelectContent>
                {MOCK_USERS.map((user) => (
                  <SelectItem key={user.id} value={user.email}>
                    {user.name} ({t(user.role)})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" className="w-full" disabled={isLoading || !email}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t('login')}
          </Button>
          <Button variant="outline" className="w-full" type="button">
            {t('login_with_google')}
          </Button>
        </form>
      </TabsContent>
      <TabsContent value="secure" className="mt-4 space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="aadhaar">Aadhaar Number</Label>
          <Input
            id="aadhaar"
            inputMode="numeric"
            placeholder="1234 5678 9012"
            value={aadhaar}
            onChange={(event) => setAadhaar(formatAadhaar(event.target.value))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            inputMode="numeric"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(event) => setPhone(formatPhone(event.target.value))}
          />
        </div>
        <Button
          type="button"
          variant="secondary"
          className="w-full"
          onClick={handleSendOtp}
          disabled={otpSent && otpTimer > 0}
        >
          {otpSent && otpTimer > 0
            ? `OTP sent • ${otpTimer}s`
            : 'Send OTP'}
        </Button>
        {otpSent && (
          <div className="grid gap-2">
            <Label htmlFor="otp">Enter OTP</Label>
            <Input
              id="otp"
              inputMode="numeric"
              maxLength={6}
              placeholder="123456"
              value={otpCode}
              onChange={(event) => setOtpCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
            />
          </div>
        )}
        <Button
          type="button"
          className="w-full"
          onClick={handleSecureSubmit}
          disabled={secureLoading || !otpSent}
        >
          {secureLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Verify & Continue
        </Button>
      </TabsContent>
    </Tabs>
  );
}
