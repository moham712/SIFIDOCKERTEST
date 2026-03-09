/**
 * OtpInput — 6-digit OTP verification input component.
 * Renders individual input boxes for each digit with auto-focus behavior.
 */

import { useRef, useEffect } from 'react'

export default function OtpInput({ value, onChange }) {
  const inputRefs = useRef([])

  useEffect(() => {
    // Focus first input on mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus()
    }
  }, [])

  const handleChange = (index, inputValue) => {
    if (inputValue.length > 1) {
      // Handle paste
      handlePaste(inputValue, index)
      return
    }

    // Reject non-digit characters
    if (inputValue && !/^\d$/.test(inputValue)) return

    // Update the digit at this index
    const digits = Array.from({ length: 6 }, (_, i) => value[i] || '')
    digits[index] = inputValue
    const newValue = digits.join('')
    onChange(newValue.slice(0, 6))

    // Auto-focus next input if digit was entered
    if (inputValue && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      const digits = value.split('')
      
      if (digits[index]) {
        // Clear current digit
        digits[index] = ''
        const newValue = digits.join('')
        onChange(newValue)
      } else if (index > 0) {
        // Move to previous input and clear it
        digits[index - 1] = ''
        const newValue = digits.join('')
        onChange(newValue)
        inputRefs.current[index - 1]?.focus()
      }
    }
  }

  const handlePaste = (pastedData, startIndex) => {
    // Extract only digits from pasted data
    const digits = pastedData.replace(/\D/g, '').slice(0, 6)
    
    // Create new value by combining existing digits with pasted ones
    const currentDigits = value.split('')
    for (let i = 0; i < digits.length && (startIndex + i) < 6; i++) {
      currentDigits[startIndex + i] = digits[i]
    }
    
    const newValue = currentDigits.join('')
    onChange(newValue)

    // Focus the next empty input or last filled input
    const nextFocusIndex = Math.min(startIndex + digits.length, 5)
    inputRefs.current[nextFocusIndex]?.focus()
  }

 const digits = Array.from({ length: 6 }, (_, i) => value[i] || '')

  return (
    <div className="flex gap-3 justify-center">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => (inputRefs.current[index] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          className={`
            w-12 h-14 text-center text-xl font-display font-bold rounded-xl border transition-all duration-150
            ${digit 
              ? 'bg-cream-50 text-charcoal-500 border-primary-500 shadow-[0_0_0_3px_rgba(184,106,60,0.14)]' 
              : 'bg-white text-charcoal-500 border-charcoal-200'
            }
            focus:border-primary-500 focus:ring-2 focus:ring-primary-500/25 focus:outline-none
          `}
        />
      ))}
    </div>
  )
}