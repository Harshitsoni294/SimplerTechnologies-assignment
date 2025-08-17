import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Mail } from 'lucide-react';

interface EmailVerificationModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  email: string;
}

export const EmailVerificationModal = ({
  isOpen,
  onOpenChange,
  email,
}: EmailVerificationModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Mail className="h-8 w-8 text-primary" />
          </div>
          <DialogTitle className="text-xl text-center">Check your inbox</DialogTitle>
          <DialogDescription className="text-center">
            We've sent you a verification email at{' '}
            <span className="font-medium text-foreground">{email}</span>
            <br />
            <br />
            Please click the link in the email to verify your account and complete your registration.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};