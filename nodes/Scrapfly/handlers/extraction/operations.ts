import { INodeProperties } from 'n8n-workflow';

export const Extraction: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		displayOptions: {
			show: {
				resource: ['Extraction'],
			},
		},
		options: [
			{
				name: 'Extract Data From an HTML, Text, or Markdown Document Using AI',
				value: 'WebPageDataExtraction',
				action: 'Extract data from an html text or markdown document using ai',
				description:
					'Extracts structured data from any text content. Uses AI, LLM, and custom parsing instructions.',
			},
		],
		default: 'WebPageDataExtraction',
		noDataExpression: true,
	},
	{
		displayName: 'Body',
		name: 'body',
		type: 'string',
		required: true,
		default: '',
		description:
			'The request body must contain the content of the page you want to extract data from. The content must be in the format specified by the `content_type` HTTP parameter.',
		displayOptions: {
			show: {
				operation: ['WebPageDataExtraction'],
				resource: ['Extraction'],
			},
		},
	},
	{
		displayName: 'Content Type',
		name: 'content_type',
		type: 'options',
		// eslint-disable-next-line n8n-nodes-base/node-param-options-type-unsorted-items
		options: [
			/* eslint-disable n8n-nodes-base/node-param-display-name-miscased --
			   MIME types are lowercase by spec; title-casing them renders
			   'Application/json' in the picker. Values were never affected. */
			{
				name: 'application/json',
				value: 'application/json',
			},
			{
				name: 'application/ld+json',
				value: 'application/ld+json',
			},
			{
				name: 'application/xhtml+xml',
				value: 'application/xhtml+xml',
			},
			{
				name: 'application/xml',
				value: 'application/xml',
			},
			{
				name: 'text/csv',
				value: 'text/csv',
			},
			{
				name: 'text/html',
				value: 'text/html',
			},
			{
				name: 'text/markdown',
				value: 'text/markdown',
			},
			{
				name: 'text/plain',
				value: 'text/plain',
			},
			/* eslint-enable n8n-nodes-base/node-param-display-name-miscased */
		],
		default: 'text/html',
		required: true,
		description:
			'Content type of the document pass in the body - You must specify the content type of the document by using this parameter',
		displayOptions: {
			show: {
				operation: ['WebPageDataExtraction'],
				resource: ['Extraction'],
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		default: {},
		placeholder: 'Add Field',
		displayOptions: {
			show: {
				operation: ['WebPageDataExtraction'],
				resource: ['Extraction'],
			},
		},
		options: [
			{
				displayName: 'URL',
				description:
					'This URL is used to transform any relative URLs in the document into absolute URLs automatically',
				name: 'url',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Charset',
				description:
					'Charset of the document pass in the body. If you are not sure, you can use the `auto` value and we will try to detect it.',
				name: 'charset',
				type: 'string',
				default: 'auto',
			},
			{
				displayName: 'Extraction Template',
				description:
					'Saved-template slug (e.g. "product-card") OR inline JSON template. Saved templates let you manage versions in the Scrapfly dashboard and reference them by slug instead of pasting JSON on every call. See https://scrapfly.io/docs/extraction-api/getting-started#api_param_extraction_template.',
				name: 'extraction_template',
				type: 'string',
				placeholder: 'product-card OR {"source":"html","selectors":[...]}',
				default: '',
			},
			{
				displayName: 'Extraction Prompt',
				description: 'AI Extraction to auto parse the scraped document to get structured data',
				name: 'extraction_prompt',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Extraction Model',
				description: 'AI Extraction to auto parse the scraped document to get structured data',
				name: 'extraction_model',
				type: 'options',
				options: [
					{ name: 'Article', value: 'article' },
					{ name: 'Event', value: 'event' },
					{ name: 'Food Recipe', value: 'food_recipe' },
					{ name: 'Hotel', value: 'hotel' },
					{ name: 'Hotel Listing', value: 'hotel_listing' },
					{ name: 'Job Listing', value: 'job_listing' },
					{ name: 'Job Posting', value: 'job_posting' },
					{ name: 'Organization', value: 'organization' },
					{ name: 'Product', value: 'product' },
					{ name: 'Product Listing', value: 'product_listing' },
					{ name: 'Real Estate Property', value: 'real_estate_property' },
					{ name: 'Real Estate Property Listing', value: 'real_estate_property_listing' },
					{ name: 'Review List', value: 'review_list' },
					{ name: 'Search Engine Results', value: 'search_engine_results' },
					{ name: 'Social Media Post', value: 'social_media_post' },
					{ name: 'Software', value: 'software' },
					{ name: 'Stock', value: 'stock' },
					{ name: 'Vehicle Ad', value: 'vehicle_ad' },
					{ name: 'Vehicle Ad Listing', value: 'vehicle_ad_listing' },
				],
				default: 'product',
			},
			{
				displayName: 'Webhook Name',
				description:
					'Queue your data extraction request and redirect API response to a provided webhook endpoint',
				name: 'webhook_name',
				type: 'string',
				default: '',
			},
		],
	},
];