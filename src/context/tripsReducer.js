export const initialState = []

export function tripsReducer(state, action) {
  switch (action.type) {
    case 'ADD_TRIP':
      return [...state, action.payload]

    case 'DELETE_TRIP':
      return state.filter((trip) => trip.id !== action.payload)

    case 'ADD_ITEM':
      return state.map((trip) =>
        trip.id === action.tripId
          ? { ...trip, items: [...trip.items, action.item] }
          : trip
      )

    case 'UPDATE_ITEM':
      return state.map((trip) =>
        trip.id === action.tripId
          ? {
              ...trip,
              items: trip.items.map((item) =>
                item.id === action.itemId ? { ...item, ...action.changes } : item
              ),
            }
          : trip
      )

    case 'TOGGLE_ITEM':
      return state.map((trip) =>
        trip.id === action.tripId
          ? {
              ...trip,
              items: trip.items.map((item) =>
                item.id === action.itemId ? { ...item, packed: !item.packed } : item
              ),
            }
          : trip
      )

    case 'REMOVE_ITEM':
      return state.map((trip) =>
        trip.id === action.tripId
          ? { ...trip, items: trip.items.filter((item) => item.id !== action.itemId) }
          : trip
      )

    default:
      return state
  }
}