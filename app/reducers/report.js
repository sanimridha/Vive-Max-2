const reportReducer = (state, action) => {
  switch (action.type) {
    case 'SET_DATA':
      return {
        ...state,
        ...(action.payload || {}),
      }
    default:
      return state
  }
}

export default reportReducer
