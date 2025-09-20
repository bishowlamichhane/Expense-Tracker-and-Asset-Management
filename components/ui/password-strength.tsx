'use client'

import React from 'react'
import { calculatePasswordStrength } from '@/app/schemas/signUpSchema'
import { GoTriangleLeft } from "react-icons/go";

interface PasswordStrengthProps {
  password: string
  show?: boolean
}

export const PasswordStrength: React.FC<PasswordStrengthProps> = ({ password, show = true }) => {
  if (!password || !show) return null

  const { strength, score } = calculatePasswordStrength(password)
  
  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case 'Weak': return 'bg-red-500'
      case 'Medium': return 'bg-yellow-500'
      case 'Strong': return 'bg-blue-500'
      case 'Very Strong': return 'bg-green-500'
      default: return 'bg-gray-300'
    }
  }

  const getTextColor = (strength: string) => {
    switch (strength) {
      case 'Weak': return 'text-red-500'
      case 'Medium': return 'text-yellow-500'
      case 'Strong': return 'text-blue-500'
      case 'Very Strong': return 'text-green-500'
      default: return 'text-gray-500'
    }
  }

  const requirements = [
    { 
      text: 'At least 8 characters', 
      met: password.length >= 8 
    },
    { 
      text: 'Contains a letter', 
      met: /[a-zA-Z]/.test(password) 
    },
    { 
      text: 'Contains a number', 
      met: /[0-9]/.test(password) 
    },
    { 
      text: 'Contains a special character', 
      met: /[!@#$%^&*(),.?":{}|<>]/.test(password) 
    },
    { 
      text: 'Contains uppercase letter', 
      met: /[A-Z]/.test(password) 
    },
    { 
      text: 'Contains lowercase letter', 
      met: /[a-z]/.test(password) 
    }
  ]

  return (
    <div className="absolute left-98 -top-16 ml-4 w-72 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-10">
    <div className='absolute -left-6 top-15' ><GoTriangleLeft color='grey' size={34}/></div>
      <div className="space-y-4">
        {/* Password Strength Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Password Strength</span>
            <span className={`text-sm font-semibold ${getTextColor(strength)}`}>
              {strength}
            </span>
          </div>
          
          <div className="space-y-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${getStrengthColor(strength)}`}
                style={{ width: `${(score / 7) * 100}%` }}
              />
            </div>
            
            <div className="text-xs text-gray-500">
              Score: {score}/7
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200"></div>

        {/* Requirements Section */}
        <div className="space-y-2">
          <span className="text-sm font-medium text-gray-700">Requirements</span>
          <div className="space-y-1">
            {requirements.map((req, index) => (
              <div key={index} className="flex items-center space-x-2 text-sm">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                  req.met ? 'bg-green-500' : 'bg-gray-300'
                }`}>
                  {req.met && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className={req.met ? 'text-green-600' : 'text-gray-500'}>
                  {req.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

interface PasswordRequirementsProps {
  password: string
}

export const PasswordRequirements: React.FC<PasswordRequirementsProps> = ({ password }) => {
  const requirements = [
    { 
      text: 'At least 8 characters', 
      met: password.length >= 8 
    },
    { 
      text: 'Contains a letter', 
      met: /[a-zA-Z]/.test(password) 
    },
    { 
      text: 'Contains a number', 
      met: /[0-9]/.test(password) 
    },
    { 
      text: 'Contains a special character', 
      met: /[!@#$%^&*(),.?":{}|<>]/.test(password) 
    },
    { 
      text: 'Contains uppercase letter', 
      met: /[A-Z]/.test(password) 
    },
    { 
      text: 'Contains lowercase letter', 
      met: /[a-z]/.test(password) 
    }
  ]

  if (!password) return null

  return (
    <div className="mt-2 space-y-1">
      {requirements.map((req, index) => (
        <div key={index} className="flex items-center space-x-2 text-sm">
          <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
            req.met ? 'bg-green-500' : 'bg-gray-300'
          }`}>
            {req.met && (
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </div>
          <span className={req.met ? 'text-green-600' : 'text-gray-500'}>
            {req.text}
          </span>
        </div>
      ))}
    </div>
  )
}
