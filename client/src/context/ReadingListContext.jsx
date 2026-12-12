import { createContext, useContext, useEffect, useReducer } from 'react';

const STORAGE_KEY = 'library_reading_list';

function loadInitialItems() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      const exists = state.items.some((item) => item.id === action.payload.id);
      if (exists) return state;
      return {
        ...state,
        items: [...state.items, action.payload],
      };
    }
    case 'REMOVE_BOOK':
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    case 'CLEAR_LIST':
      return {
        ...state,
        items: [],
      };
    default:
      return state;
  }
}

const ReadingListContext = createContext(null);

export function ReadingListProvider({ children }) {
  const [state, dispatch] = useReducer(readingListReducer, undefined, () => ({
    items: loadInitialItems(),
  }));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // Ignore storage quota errors
    }
  }, [state.items]);

  const addBook = (book) => dispatch({ type: 'ADD_BOOK', payload: book });
  const removeBook = (bookId) => dispatch({ type: 'REMOVE_BOOK', payload: bookId });
  const clearList = () => dispatch({ type: 'CLEAR_LIST' });

  return (
    <ReadingListContext.Provider
      value={{
        items: state.items,
        count: state.items.length,
        addBook,
        removeBook,
        clearList,
        dispatch,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const context = useContext(ReadingListContext);
  if (!context) {
    throw new Error('useReadingList must be used within a ReadingListProvider');
  }
  return context;
}