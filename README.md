# n8n-nodes-scrapfly

This is an n8n community node. It lets you use ScrapFly in your n8n workflows. [n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

[ScrapFly.io](https://scrapfly.io/) provides data collection APIs for web page scraping, screenshots, and AI data extraction at scale. Integrating ScrapFly within a workflow enables extracting web page sources, parsing for structured data, or taking screenshots as binary files.

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation. See examples
from [Scrapfly documentation](https://scrapfly.io/docs/integration/n8n) to see usage.

## Operations
- __Scrape web page URLs__  
Scrapes the HTML source of a given web page URL with the support of headless browsers, proxies, and Unblocker anti-bot bypass.
- __Extract Data From an HTML, Text, or Markdown Document Using AI__  
Automatically parse HTML, Text, or Markdown documents using pre-defined templates or LLM prompts to extract structured data.
- __Capture web page screenshot__  
Takes a screenshot of a web page as an image file given its URL.
- __Get account info__  
Get information about the current account subscription and its usage.

## Credentials

ScrapFly API key is used as a credential key. To get your API key, register for free.

## Usage

For example, regarding usage and predefined workflow templates, please look at [ScrapFly's n8n integration docs](https://scrapfly.io/docs/integration/n8n).

### Unblocker (formerly "Anti-Scraping Protection")

The anti-bot bypass field on the __Scrape Web Page__ and __Scrape API Request__ operations is
named __Unblocker__. The node sends it as `asp`.

A node saved before version 0.1.10 stored the field under its former name, __Anti-Scraping
Protection__ (`asp`). Version 0.1.10 dropped that key when loading the workflow, so such a node
ran with the Unblocker off. From 0.2.0, nodes saved before (node version 1) declare it again,
as __Anti-Scraping Protection (Legacy)__, so the node sends a stored `asp` value, which wins
over __Unblocker__ when both are set. A workflow re-saved under 0.1.10 may have lost the key:
check __Unblocker__ to turn the bypass back on. New nodes (node version 2) show __Unblocker__
alone.

## Resources

* [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
* [ScrapFly documentation](https://scrapfly.io/docs)

## Development 

To publish a new release, you need repo access and play command like `make bump-version VERSION=0.1.3`
