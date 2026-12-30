import { useCallback, useReducer } from 'react';

const LIMIT = 100;
const PAUSE = 700;

function reduce(state, action) {
    const { past, present, future } = state;
    switch (action.type) {
        case 'change': {
            const next = action.update(present);
            const keys = Object.keys(next).filter((key) => next[key] !== present[key]).join();
            if (!keys) return state;
            // Dragging a slider or typing a word is one step, not fifty.
            const same = keys === state.keys && action.at - state.at < PAUSE;
            return { past: same ? past : [...past, present].slice(-LIMIT), present: next, future: [], keys, at: action.at };
        }
        case 'undo':
            return past.length ? { past: past.slice(0, -1), present: past.at(-1), future: [present, ...future] } : state;
        case 'redo':
            return future.length ? { past: [...past, present], present: future[0], future: future.slice(1) } : state;
        default:
            return state;
    }
}

export function useHistory(initial) {
    const [state, dispatch] = useReducer(reduce, undefined, () => ({ past: [], present: initial(), future: [] }));
    const change = useCallback((update) => dispatch({ type: 'change', update, at: Date.now() }), []);
    const undo = useCallback(() => dispatch({ type: 'undo' }), []);
    const redo = useCallback(() => dispatch({ type: 'redo' }), []);
    return { value: state.present, change, undo, redo, canUndo: state.past.length > 0, canRedo: state.future.length > 0 };
}
