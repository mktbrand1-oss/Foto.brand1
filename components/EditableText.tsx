
import React, { useState, useRef, useEffect } from 'react';

interface EditableTextProps {
  initialValue: string;
  onSave: (newValue: string) => void;
  isTextarea?: boolean;
  className?: string;
  inputClassName?: string;
}

const EditableText: React.FC<EditableTextProps> = ({
  initialValue,
  onSave,
  isTextarea = false,
  className = '',
  inputClassName = ''
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    onSave(value);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !isTextarea) {
      handleSave();
    } else if (e.key === 'Escape') {
      setValue(initialValue);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    if (isTextarea) {
      return (
        <textarea
          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          className={`w-full bg-brand-dark border border-gray-600 rounded-md shadow-sm py-2 px-3 text-brand-text-main focus:outline-none focus:ring-brand-primary focus:border-brand-primary ${inputClassName}`}
          rows={5}
        />
      );
    }
    return (
      <input
        ref={inputRef as React.RefObject<HTMLInputElement>}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleSave}
        onKeyDown={handleKeyDown}
        className={`w-full bg-brand-dark border border-gray-600 rounded-md shadow-sm py-2 px-3 text-brand-text-main focus:outline-none focus:ring-brand-primary focus:border-brand-