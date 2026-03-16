const reportReducer = (state, action) => {
  switch (action.type) {
    case 'SET_PROFILE':
      return {
        ...state,
        ...action.payload,
      }
    default:
      return state
  }
}

export default reportReducer
