/** Shared springs so every interaction feels like it belongs to the same site. */
export const snappy = { type: 'spring', stiffness: 420, damping: 30, mass: 0.8 } as const
export const soft = { type: 'spring', stiffness: 160, damping: 22 } as const
