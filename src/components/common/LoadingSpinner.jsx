import React from 'react'
import { Coffee } from 'lucide-react'

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Coffee className="w-12 h-12 text-coffee-500 animate-pulse mb-4" />
      <p className="text-coffee-400 font-medium">{message}</p>
    </div>
  )
}

export default LoadingSpinner