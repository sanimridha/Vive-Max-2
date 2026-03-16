import React, { useReducer, createContext, useContext } from 'react'
import rootReducer, { initialState } from 'app/reducers/rootReducer'

export const Context = createContext()

export const ContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(rootReducer, initialState)

  return <Context.Provider value={{ ...state, dispatch }}>{children}</Context.Provider>
}

export const useData = () => useContext(Context)
