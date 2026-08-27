import { act, renderHook, waitFor } from '@testing-library/react-native';

import { withQueryClient } from '@/test/testUtils';

import type { Booking } from '../domain/types';
import { useBookingFlow } from './useBookingFlow';

jest.mock('../api/consultationsApi', () => ({
  createBooking: jest.fn(),
}));

import { createBooking } from '../api/consultationsApi';

const mockedCreateBooking = createBooking as jest.MockedFunction<typeof createBooking>;

describe('useBookingFlow', () => {
  beforeEach(() => {
    mockedCreateBooking.mockReset();
  });

  it('starts idle and moves to confirming once a slot is selected', () => {
    const { result } = renderHook(() => useBookingFlow('doc-1', 'Test Patient'), {
      wrapper: withQueryClient(),
    });

    expect(result.current.state.step).toBe('idle');

    act(() => result.current.selectSlot('slot-1'));

    expect(result.current.state).toEqual({ step: 'confirming', slotId: 'slot-1' });
  });

  it('transitions to confirmed on a successful booking', async () => {
    const booking: Booking = {
      id: 'booking-1',
      doctorId: 'doc-1',
      slotId: 'slot-1',
      patientName: 'Test Patient',
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    mockedCreateBooking.mockResolvedValue(booking);

    const { result } = renderHook(() => useBookingFlow('doc-1', 'Test Patient'), {
      wrapper: withQueryClient(),
    });

    act(() => result.current.selectSlot('slot-1'));
    await act(() => result.current.confirm());

    await waitFor(() => expect(result.current.state.step).toBe('confirmed'));
    expect(result.current.state).toEqual({ step: 'confirmed', booking });
  });

  it('transitions to conflict when the server rejects the slot as already booked', async () => {
    const booking: Booking = {
      id: 'booking-1',
      doctorId: 'doc-1',
      slotId: 'slot-1',
      patientName: 'Test Patient',
      status: 'failed',
      createdAt: new Date().toISOString(),
      failureReason: 'ALREADY_BOOKED',
    };
    mockedCreateBooking.mockResolvedValue(booking);

    const { result } = renderHook(() => useBookingFlow('doc-1', 'Test Patient'), {
      wrapper: withQueryClient(),
    });

    act(() => result.current.selectSlot('slot-1'));
    await act(() => result.current.confirm());

    await waitFor(() => expect(result.current.state.step).toBe('conflict'));
    expect(result.current.state).toEqual({ step: 'conflict', slotId: 'slot-1', reason: 'ALREADY_BOOKED' });
  });

  it('transitions to failed when the network call throws', async () => {
    mockedCreateBooking.mockRejectedValue(new Error('network down'));

    const { result } = renderHook(() => useBookingFlow('doc-1', 'Test Patient'), {
      wrapper: withQueryClient(),
    });

    act(() => result.current.selectSlot('slot-1'));
    await act(() => result.current.confirm());

    await waitFor(() => expect(result.current.state.step).toBe('failed'));
  });

  it('allows retrying (and succeeding) after a failure without reselecting the slot', async () => {
    mockedCreateBooking.mockRejectedValueOnce(new Error('network down'));
    const booking: Booking = {
      id: 'booking-1',
      doctorId: 'doc-1',
      slotId: 'slot-1',
      patientName: 'Test Patient',
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    mockedCreateBooking.mockResolvedValueOnce(booking);

    const { result } = renderHook(() => useBookingFlow('doc-1', 'Test Patient'), {
      wrapper: withQueryClient(),
    });

    act(() => result.current.selectSlot('slot-1'));
    await act(() => result.current.confirm());
    await waitFor(() => expect(result.current.state.step).toBe('failed'));

    await act(() => result.current.confirm());
    await waitFor(() => expect(result.current.state.step).toBe('confirmed'));
    expect(mockedCreateBooking).toHaveBeenCalledTimes(2);
    expect(mockedCreateBooking).toHaveBeenLastCalledWith({ doctorId: 'doc-1', slotId: 'slot-1', patientName: 'Test Patient' });
  });

  it('resets back to idle', () => {
    const { result } = renderHook(() => useBookingFlow('doc-1', 'Test Patient'), {
      wrapper: withQueryClient(),
    });

    act(() => result.current.selectSlot('slot-1'));
    act(() => result.current.reset());

    expect(result.current.state).toEqual({ step: 'idle' });
  });
});
