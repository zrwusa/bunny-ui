import type * as React from 'react';
import { cn } from '../internal/cn';

export interface InputGroupProps extends React.HTMLAttributes<HTMLDivElement> {}
export interface InputGroupTextProps extends React.HTMLAttributes<HTMLDivElement> {}
export interface InputGroupInputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
export interface InputGroupTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

function InputGroup({ className, ...props }: InputGroupProps) {
  return (
    <div
      className={cn(
        'flex w-full items-stretch rounded-md border border-input bg-background shadow-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2',
        className
      )}
      {...props}
    />
  );
}

function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center border-r border-input px-3 text-sm text-muted-foreground [&:last-child]:border-l [&:last-child]:border-r-0',
        className
      )}
      {...props}
    />
  );
}

function InputGroupInput({ className, ...props }: InputGroupInputProps) {
  return (
    <input
      className={cn(
        'flex h-10 w-full min-w-0 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  );
}

function InputGroupTextarea({ className, ...props }: InputGroupTextareaProps) {
  return (
    <textarea
      className={cn(
        'flex min-h-10 w-full min-w-0 resize-y bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  );
}

export { InputGroup, InputGroupInput, InputGroupText, InputGroupTextarea };
