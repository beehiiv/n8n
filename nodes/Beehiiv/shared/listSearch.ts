import type { ILoadOptionsFunctions, INodeListSearchResult, INodePropertyOptions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

import { locatorValue } from './locator';
import { beehiivApiRequest } from './transport';

const MAX_LOAD_OPTIONS_PAGES = 10;

type BeehiivNamedResource = {
   id: string;
   name: string;
};

type BeehiivPage<T> = {
   data?: Array<T>;
   page?: number;
   total_pages?: number;
};

function getPublicationId(context: ILoadOptionsFunctions): string {
   const publicationId = locatorValue(context.getCurrentNodeParameter('publicationId', { extractValue: true }));

   if (!publicationId) {
      throw new NodeOperationError(context.getNode(), 'Select a publication first');
   }

   return publicationId;
}

function filterResults(results: INodeListSearchResult['results'], filter?: string): INodeListSearchResult['results'] {
   if (!filter) {
      return results;
   }

   const query = filter.toLowerCase();
   return results.filter(
      (item) => item.name.toLowerCase().includes(query) || String(item.value).toLowerCase().includes(query),
   );
}

async function fetchNamedPage(
   context: ILoadOptionsFunctions,
   path: string,
   page: number,
   qs: Record<string, string | number> = {},
): Promise<BeehiivPage<BeehiivNamedResource>> {
   return (await beehiivApiRequest.call(context, 'GET', path, {
      limit: 100,
      page,
      ...qs,
   })) as BeehiivPage<BeehiivNamedResource>;
}

async function searchNamedCollection(
   context: ILoadOptionsFunctions,
   path: string,
   filter?: string,
   paginationToken?: string,
   qs: Record<string, string | number> = {},
): Promise<INodeListSearchResult> {
   const page = paginationToken ? Number(paginationToken) : 1;
   const response = await fetchNamedPage(context, path, page, qs);

   const results = (response.data ?? []).map((item) => ({
      name: item.name,
      value: item.id,
   }));

   const nextPage = page < (response.total_pages ?? 1) ? String(page + 1) : undefined;

   return {
      results: filterResults(results, filter),
      paginationToken: nextPage,
   };
}

async function loadNamedOptions(
   context: ILoadOptionsFunctions,
   path: string,
   page = 1,
   accumulated: Array<INodePropertyOptions> = [],
): Promise<Array<INodePropertyOptions>> {
   const response = await fetchNamedPage(context, path, page);
   const nextOptions = [
      ...accumulated,
      ...(response.data ?? []).map((item) => ({
         name: item.name,
         value: item.id,
      })),
   ];
   const totalPages = Math.min(response.total_pages ?? 1, MAX_LOAD_OPTIONS_PAGES);

   if (page < totalPages) {
      return loadNamedOptions(context, path, page + 1, nextOptions);
   }

   return nextOptions.sort((left, right) => left.name.localeCompare(right.name));
}

export async function searchPublications(
   this: ILoadOptionsFunctions,
   filter?: string,
   paginationToken?: string,
): Promise<INodeListSearchResult> {
   return searchNamedCollection(this, '/publications', filter, paginationToken, {
      order_by: 'name',
      direction: 'asc',
   });
}

export async function searchNewsletterLists(
   this: ILoadOptionsFunctions,
   filter?: string,
   paginationToken?: string,
): Promise<INodeListSearchResult> {
   const publicationId = getPublicationId(this);
   return searchNamedCollection(this, `/publications/${publicationId}/newsletter_lists`, filter, paginationToken);
}

export async function searchAutomations(
   this: ILoadOptionsFunctions,
   filter?: string,
   paginationToken?: string,
): Promise<INodeListSearchResult> {
   const publicationId = getPublicationId(this);
   return searchNamedCollection(this, `/publications/${publicationId}/automations`, filter, paginationToken);
}

export async function getAutomations(this: ILoadOptionsFunctions): Promise<Array<INodePropertyOptions>> {
   const publicationId = getPublicationId(this);
   return loadNamedOptions(this, `/publications/${publicationId}/automations`);
}

export async function getNewsletterLists(this: ILoadOptionsFunctions): Promise<Array<INodePropertyOptions>> {
   const publicationId = getPublicationId(this);
   return loadNamedOptions(this, `/publications/${publicationId}/newsletter_lists`);
}

export async function getPremiumTiers(this: ILoadOptionsFunctions): Promise<Array<INodePropertyOptions>> {
   const publicationId = getPublicationId(this);
   return loadNamedOptions(this, `/publications/${publicationId}/tiers`);
}
