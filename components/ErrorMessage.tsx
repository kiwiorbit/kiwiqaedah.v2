import React from 'react';

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg min-h-[40vh] flex flex-col items-center justify-center text-center" role="alert">
      <i className="fas fa-exclamation-triangle text-6xl text-red-500 mb-4"></i>
      <p className="font-bold text-xl">Oh no, something went wrong!</p>
      <p className="mt-2">{message}</p>
    </div>
  );
};

export default ErrorMessage;