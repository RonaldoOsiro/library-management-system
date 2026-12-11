import { validate } from 'class-validator';
import { RegisterDto } from './register.dto';

describe('RegisterDto', () => {
  const createRegistration = (password: string) =>
    Object.assign(new RegisterDto(), {
      name: 'New Patron',
      email: 'patron@example.com',
      password,
    });

  it('rejects passwords shorter than the API minimum', async () => {
    const errors = await validate(createRegistration('short-pass'));

    expect(errors.some((error) => error.property === 'password')).toBe(true);
  });

  it('accepts a password meeting the API minimum', async () => {
    const errors = await validate(createRegistration('twelve-chars'));

    expect(errors).toHaveLength(0);
  });
});
