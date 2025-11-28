import { useState, useEffect } from "react";

interface ObfuscatedEmailProps {
  email: string;
  className?: string;
  "data-testid"?: string;
}

export function ObfuscatedEmail({ email, className = "", "data-testid": testId }: ObfuscatedEmailProps) {
  const [decodedEmail, setDecodedEmail] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const encoded = email.split('').map(char => char.charCodeAt(0));
    const decoded = encoded.map(code => String.fromCharCode(code)).join('');
    setDecodedEmail(decoded);
  }, [email]);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (decodedEmail) {
      window.location.href = `mailto:${decodedEmail}`;
    }
  };

  const displayEmail = decodedEmail.replace('@', ' [at] ').replace('.', ' [dot] ');

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`text-left cursor-pointer hover:underline ${className}`}
      data-testid={testId}
      aria-label={`Send email to ${isHovered ? decodedEmail : 'our support team'}`}
    >
      {isHovered ? decodedEmail : displayEmail}
    </button>
  );
}

export function ProtectedEmailLink({ 
  email, 
  className = "",
  children,
  "data-testid": testId
}: { 
  email: string; 
  className?: string;
  children?: React.ReactNode;
  "data-testid"?: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (mounted) {
      window.location.href = `mailto:${email}`;
    }
  };

  if (!mounted) {
    return (
      <span className={className} data-testid={testId}>
        {children || email.replace('@', ' [at] ').replace('.', ' [dot] ')}
      </span>
    );
  }

  return (
    <a
      href="#"
      onClick={handleClick}
      className={className}
      data-testid={testId}
    >
      {children || email}
    </a>
  );
}
