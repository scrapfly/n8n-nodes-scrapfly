import { urlsafe_b64encode } from '../../handlers/utils';

describe('urlsafe_b64encode', () => {
	it('writes the url-safe alphabet without padding', () => {
		expect(urlsafe_b64encode('>>>???')).toBe('Pj4-Pz8_');
		expect(urlsafe_b64encode('hello')).toBe('aGVsbG8');
	});

	it('encodes an input of 300 KiB', () => {
		const input = 'line of text with + and / and é 日本\n'.repeat(7000);

		expect(Buffer.from(urlsafe_b64encode(input), 'base64url').toString('utf8')).toBe(input);
	});
});
