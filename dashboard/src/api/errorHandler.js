let navigateToError = null;

export const registerErrorNavigation = (navigate) => {
  navigateToError = navigate;

  return () => {
    navigateToError = null;
  };
};

export const handleApiError = (error) => {
  const message =
    error.response?.data?.message ||
    "Something went wrong";

  if (navigateToError) {
    navigateToError("/error", {
      state: { message },
    });
  }

  return Promise.reject(error);
};