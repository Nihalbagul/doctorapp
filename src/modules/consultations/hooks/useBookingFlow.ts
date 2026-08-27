import { useCallback, useReducer } from 'react';

import type { BookingRejectionReason } from '../domain/bookingRules';
import type { Booking } from '../domain/types';
import { useCreateBookingMutation } from './useCreateBookingMutation';

export type BookingFlowState =
  | { step: 'idle' }
  | { step: 'confirming'; slotId: string }
  | { step: 'submitting'; slotId: string }
  | { step: 'confirmed'; booking: Booking }
  | { step: 'conflict'; slotId: string; reason: BookingRejectionReason }
  | { step: 'failed'; slotId: string; message: string };

type Action =
  | { type: 'SELECT_SLOT'; slotId: string }
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_SUCCESS'; booking: Booking }
  | { type: 'SUBMIT_CONFLICT'; reason: BookingRejectionReason }
  | { type: 'SUBMIT_ERROR'; message: string }
  | { type: 'RESET' };

/** States from which a submission can be (re)attempted — all carry a slotId. */
function slotIdOf(state: BookingFlowState): string | null {
  return state.step === 'confirming' || state.step === 'submitting' || state.step === 'conflict' || state.step === 'failed'
    ? state.slotId
    : null;
}

function reducer(state: BookingFlowState, action: Action): BookingFlowState {
  switch (action.type) {
    case 'SELECT_SLOT':
      return { step: 'confirming', slotId: action.slotId };
    case 'SUBMIT_START': {
      const slotId = slotIdOf(state);
      return slotId ? { step: 'submitting', slotId } : state;
    }
    case 'SUBMIT_SUCCESS':
      return { step: 'confirmed', booking: action.booking };
    case 'SUBMIT_CONFLICT': {
      const slotId = slotIdOf(state);
      return slotId ? { step: 'conflict', slotId, reason: action.reason } : state;
    }
    case 'SUBMIT_ERROR': {
      const slotId = slotIdOf(state);
      return slotId ? { step: 'failed', slotId, message: action.message } : state;
    }
    case 'RESET':
      return { step: 'idle' };
    default:
      return state;
  }
}

const FAILURE_REASONS: BookingRejectionReason[] = ['EXPIRED', 'ALREADY_BOOKED', 'OVERLAPS_EXISTING'];

export function useBookingFlow(doctorId: string, patientName: string) {
  const [state, dispatch] = useReducer(reducer, { step: 'idle' } as BookingFlowState);
  const mutation = useCreateBookingMutation();

  const selectSlot = useCallback((slotId: string) => dispatch({ type: 'SELECT_SLOT', slotId }), []);
  const reset = useCallback(() => dispatch({ type: 'RESET' }), []);

  const confirm = useCallback(async () => {
    const slotId = slotIdOf(state);
    if (!slotId) return;
    dispatch({ type: 'SUBMIT_START' });
    try {
      const booking = await mutation.mutateAsync({ doctorId, slotId, patientName });
      if (booking.status === 'failed' && FAILURE_REASONS.includes(booking.failureReason as BookingRejectionReason)) {
        dispatch({ type: 'SUBMIT_CONFLICT', reason: booking.failureReason as BookingRejectionReason });
        return;
      }
      dispatch({ type: 'SUBMIT_SUCCESS', booking });
    } catch (error) {
      dispatch({ type: 'SUBMIT_ERROR', message: error instanceof Error ? error.message : 'Booking failed' });
    }
  }, [state, mutation, doctorId, patientName]);

  return { state, selectSlot, confirm, reset };
}
