'use client';
import React, { useState } from 'react';
import { Button, IProps as IButtonProps } from './button';
import copy from 'copy-to-clipboard';
import { Check, Copy } from 'lucide-react';
import { toast } from './toast';

interface IProps extends IButtonProps {
  value?: string;
}

export const CopyButton: React.FC<IProps> = ({ value, ...props }) => {
  const [isCopied, setIsCopied] = useState(false);

  return (
    <Button
      {...props}
      onClick={() => {
        copy(value ?? '');
        setIsCopied(true);
        toast.success('Copied!');
        setTimeout(() => {
          setIsCopied(false);
        }, 1000);
        props.onClick?.();
      }}
      Icon={isCopied ? Check : Copy}
    />
  );
};
