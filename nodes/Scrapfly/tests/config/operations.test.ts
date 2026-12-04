import { INodeProperties } from 'n8n-workflow';
import { Scrape } from '../../handlers/scrape/operations';
import { Screenshot } from '../../handlers/screenshot/operations';

// The proxy pools the node offers, each one the API accepts.
const POOLS = ['public_datacenter_pool', 'public_residential_pool'];

// Every entry of an `additionalFields` collection is a property definition.
const optionsOf = (collection: INodeProperties | undefined): INodeProperties[] =>
    (collection?.options ?? []) as INodeProperties[];

// n8n drops a stored key the node does not declare when it loads a workflow, and the
// params layer would absorb that silently, every other suite still green.
describe('scrape operations', () => {
    const additionalFieldCollections = (): INodeProperties[] =>
        Scrape.filter((property) => property.name === 'additionalFields');

    test('both operations expose an additional fields collection', () => {
        expect(additionalFieldCollections()).toHaveLength(2);
    });

    test.each([0, 1])('collection %i offers the Unblocker on every node version', (index) => {
        const toggle = optionsOf(additionalFieldCollections()[index]).find((option) => option.name === 'unblocker');

        expect(toggle?.type).toBe('boolean');
        expect(toggle?.displayOptions).toBeUndefined();
    });

    // `asp`, the Unblocker's stored name before 0.1.10, stays declared for typeVersion 1
    // nodes, whose saved value n8n would otherwise drop on load.
    test.each([0, 1])('collection %i keeps the asp toggle for version 1 nodes only', (index) => {
        const toggle = optionsOf(additionalFieldCollections()[index]).find((option) => option.name === 'asp');

        expect(toggle?.type).toBe('boolean');
        expect(toggle?.displayOptions).toEqual({ show: { '@version': [1] } });
    });

    test.each([0, 1])('collection %i offers the pools the API accepts, datacenter by default', (index) => {
        const proxyPool = optionsOf(additionalFieldCollections()[index]).find((option) => option.name === 'proxy_pool');

        const values = ((proxyPool?.options ?? []) as Array<{ value: string }>).map((option) => option.value);
        expect(values).toEqual(POOLS);
        expect(proxyPool?.default).toBe('public_datacenter_pool');
    });
});

describe('screenshot operations', () => {
    // The Screenshot API picks its pool itself and reads no proxy_pool.
    test('offer no proxy pool', () => {
        const collection = Screenshot.find((property) => property.name === 'additionalFields');

        expect(optionsOf(collection).map((option) => option.name)).not.toContain('proxy_pool');
    });
});
