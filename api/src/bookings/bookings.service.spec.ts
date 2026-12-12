jest.mock('@nestjs/common', () => ({
  Injectable: () => (target: unknown) => target,
  ConflictException: class ConflictException extends Error {},
  NotFoundException: class NotFoundException extends Error {},
  UnprocessableEntityException: class UnprocessableEntityException extends Error {},
}));
jest.mock('../prisma/prisma.service', () => ({
  PrismaService: class PrismaService {},
}));

import { ConflictException, NotFoundException, UnprocessableEntityException } from '@nestjs/common';
import { BookingsService } from './bookings.service';

describe('BookingsService', () => {
  it('rejects a booking when the end time is not later than the start time', async () => {
    const prisma = {
      space: { findFirst: jest.fn() },
    };
    const service = new BookingsService(prisma as never);

    await expect(
      service.create(1, {
        spaceId: 1,
        startAt: '2026-12-12T11:00:00.000Z',
        endAt: '2026-12-12T10:00:00.000Z',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityException);
  });

  it('rejects a booking for an inactive or missing space', async () => {
    const prisma = {
      space: { findFirst: jest.fn().mockResolvedValue(null) },
    };
    const service = new BookingsService(prisma as never);

    await expect(
      service.create(1, {
        spaceId: 99,
        startAt: '2026-12-12T10:00:00.000Z',
        endAt: '2026-12-12T11:00:00.000Z',
      }),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('rejects overlapping bookings for the same space', async () => {
    const transaction = {
      booking: {
        findFirst: jest.fn().mockResolvedValue({ id: 7 }),
        create: jest.fn(),
      },
    };
    const prisma = {
      space: { findFirst: jest.fn().mockResolvedValue({ id: 1 }) },
      $transaction: jest.fn().mockImplementation(
        async (operation: (tx: typeof transaction) => unknown) => operation(transaction),
      ),
    };
    const service = new BookingsService(prisma as never);

    await expect(
      service.create(1, {
        spaceId: 1,
        startAt: '2026-12-12T10:30:00.000Z',
        endAt: '2026-12-12T11:30:00.000Z',
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('allows back-to-back bookings and ignores cancelled reservations', async () => {
    const transaction = {
      booking: {
        findFirst: jest.fn().mockResolvedValue(null),
        create: jest.fn().mockResolvedValue({ id: 8 }),
      },
    };
    const prisma = {
      space: { findFirst: jest.fn().mockResolvedValue({ id: 1 }) },
      $transaction: jest.fn().mockImplementation(
        async (operation: (tx: typeof transaction) => unknown) => operation(transaction),
      ),
    };
    const service = new BookingsService(prisma as never);

    await expect(
      service.create(2, {
        spaceId: 1,
        startAt: '2026-12-12T11:00:00.000Z',
        endAt: '2026-12-12T12:00:00.000Z',
      }),
    ).resolves.toEqual({ id: 8 });

    expect(transaction.booking.findFirst).toHaveBeenCalledWith({
      where: {
        spaceId: 1,
        status: { not: 'CANCELLED' },
        startAt: { lt: new Date('2026-12-12T12:00:00.000Z') },
        endAt: { gt: new Date('2026-12-12T11:00:00.000Z') },
      },
      select: { id: true },
    });
    expect(transaction.booking.create).toHaveBeenCalled();
  });
});
