export const selectIsLoading = (state) =>
  state.loader.pendingRequests.length > 0;
