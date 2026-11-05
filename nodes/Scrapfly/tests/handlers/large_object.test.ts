import { IExecuteFunctions, IHttpRequestOptions } from 'n8n-workflow';
import { scrape } from '../../handlers/scrape/scrape';

const API_HOST = 'https://api.scrapfly.io';
const LARGE_OBJECT_URL = `${API_HOST}/scrape/large_object/01`;

// Answers as n8n's request helper does: the body, or { body, headers, statusCode } with returnFullResponse.
function context(format: 'clob' | 'blob', page: Buffer): { ctx: IExecuteFunctions; requests: IHttpRequestOptions[] } {
	const requests: IHttpRequestOptions[] = [];
	const parameters: Record<string, unknown> = {
		url: 'https://web-scraping.dev/product/1',
		additionalFields: {},
		method: 'GET',
	};
	const httpRequestWithAuthentication = jest.fn(async (_credential: string, options: IHttpRequestOptions) => {
		requests.push(options);
		if (options.url.startsWith(`${API_HOST}/scrape?`)) {
			return { result: { format, content: LARGE_OBJECT_URL, status: 'DONE', success: true } };
		}
		const body = options.encoding === 'arraybuffer' ? page : page.toString('utf-8');
		return options.returnFullResponse ? { body, headers: {}, statusCode: 200, statusMessage: 'OK' } : body;
	});
	const ctx = {
		getNodeParameter: jest.fn((name: string) => parameters[name]),
		getNode: jest.fn(() => ({ name: 'Scrapfly' })),
		helpers: { httpRequestWithAuthentication },
	} as unknown as IExecuteFunctions;

	return { ctx, requests };
}

describe('scrape large objects', () => {
	test('a JSON clob is its text', async () => {
		const page = Buffer.from('{"products": [{"id": 1}]}');
		const { ctx, requests } = context('clob', page);

		const response = await scrape.call(ctx, 0, 'n8n-test', API_HOST);

		expect(requests[1].url).toBe(LARGE_OBJECT_URL);
		expect(response.result.format).toBe('text');
		expect(response.result.content).toBe('{"products": [{"id": 1}]}');
	});

	test('a blob keeps every byte as base64', async () => {
		const page = Buffer.from([0x25, 0x50, 0x44, 0x46, 0x2d, 0x00, 0xff, 0x8b]);
		const { ctx } = context('blob', page);

		const response = await scrape.call(ctx, 0, 'n8n-test', API_HOST);

		expect(response.result.format).toBe('binary');
		expect(Buffer.from(response.result.content, 'base64')).toEqual(page);
	});
});
