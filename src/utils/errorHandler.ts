export const handleApiError = (error: any, defaultMessage: string = 'Something went wrong') => {
    if (error.message?.includes('Network')) {
      return 'Please check your internet connection and try again.';
    }
    if (error.message?.includes('401') || error.message?.includes('Unauthorized')) {
      return 'Please log in again to continue.';
    }
    if (error.message?.includes('400')) {
      return 'Invalid request. Please check your input and try again.';
    }
    if (error.message?.includes('404')) {
      return 'The requested resource was not found.';
    }
    if (error.message?.includes('500')) {
      return 'Server error. Please try again later.';
    }
    return error.message || defaultMessage;
  };
  