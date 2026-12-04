import type { IExecuteSingleFunctions, INodeExecutionData, INodeProperties } from 'n8n-workflow';

export const publicationSelect: INodeProperties = {
   displayName: 'Publication',
   name: 'publicationId',
   type: 'resourceLocator',
   default: { mode: 'list', value: '' },
   required: true,
   description: 'The beehiiv publication to operate on',
   modes: [
      {
         displayName: 'From List',
         name: 'list',
         type: 'list',
         typeOptions: {
            searchListMethod: 'searchPublications',
            searchable: true,
         },
      },
      {
         displayName: 'By ID',
         name: 'id',
         type: 'string',
         placeholder: 'e.g. pub_00000000-0000-0000-0000-000000000000',
      },
   ],
};

export const identifySubscriberBy: INodeProperties = {
   displayName: 'Identify Subscriber By',
   name: 'identifyBy',
   type: 'options',
   options: [
      {
         name: 'Email',
         value: 'email',
      },
      {
         name: 'Subscription ID',
         value: 'id',
      },
   ],
   default: 'email',
   description: 'How to find the existing subscriber',
};

export const subscriberEmailField: INodeProperties = {
   displayName: 'Email',
   name: 'email',
   type: 'string',
   placeholder: 'e.g. reader@example.com',
   default: '',
   required: true,
   description: 'The subscriber email address',
};

export const subscriberExpandField: INodeProperties = {
   displayName: 'Expand',
   name: 'expand',
   type: 'multiOptions',
   default: [],
   description: 'Related objects to include on the subscriber',
   options: [
      { name: 'Custom Fields', value: 'custom_fields' },
      { name: 'Newsletter Lists', value: 'newsletter_lists' },
      { name: 'Referrals', value: 'referrals' },
      { name: 'Stats', value: 'stats' },
      { name: 'Subscription Premium Tiers', value: 'subscription_premium_tiers' },
      { name: 'Tags', value: 'tags' },
   ],
   routing: {
      send: {
         type: 'query',
         property: 'expand[]',
      },
   },
};

export const subscriptionIdField: INodeProperties = {
   displayName: 'Subscription ID',
   name: 'subscriptionId',
   type: 'string',
   placeholder: 'e.g. sub_00000000-0000-0000-0000-000000000000',
   default: '',
   required: true,
   description: 'The prefixed subscription ID',
};

export const newsletterListSelect: INodeProperties = {
   displayName: 'Newsletter List',
   name: 'newsletterListId',
   type: 'resourceLocator',
   default: { mode: 'list', value: '' },
   required: true,
   description: 'The newsletter list to operate on',
   modes: [
      {
         displayName: 'From List',
         name: 'list',
         type: 'list',
         typeOptions: {
            searchListMethod: 'searchNewsletterLists',
            searchable: true,
         },
      },
      {
         displayName: 'By ID',
         name: 'id',
         type: 'string',
         placeholder: 'e.g. nl_list_00000000-0000-0000-0000-000000000000',
      },
   ],
};

export const automationSelect: INodeProperties = {
   displayName: 'Automation',
   name: 'automationId',
   type: 'resourceLocator',
   default: { mode: 'list', value: '' },
   required: true,
   description: 'The automation to enroll the subscriber in. Requires an active Add by API trigger.',
   modes: [
      {
         displayName: 'From List',
         name: 'list',
         type: 'list',
         typeOptions: {
            searchListMethod: 'searchAutomations',
            searchable: true,
         },
      },
      {
         displayName: 'By ID',
         name: 'id',
         type: 'string',
         placeholder: 'e.g. aut_00000000-0000-0000-0000-000000000000',
      },
   ],
};

export const complimentaryGiftIdField: INodeProperties = {
   displayName: 'Complimentary Gift ID',
   name: 'complimentaryGiftId',
   type: 'string',
   placeholder: 'e.g. comp_access_00000000-0000-0000-0000-000000000000',
   default: '',
   description: 'Prefixed ID of the complimentary access object to apply to the subscriber',
   routing: {
      send: {
         type: 'body',
         property: 'complimentary_gift_id',
      },
   },
};

export const premiumTierNamesField: INodeProperties = {
   displayName: 'Premium Tier Names',
   name: 'premiumTiers',
   type: 'string',
   default: [],
   typeOptions: {
      multipleValues: true,
   },
   placeholder: 'e.g. VIP',
   description:
      'Premium tier names to assign. Can be combined with Premium Tier Names or IDs and takes precedence over Tier.',
   routing: {
      send: {
         type: 'body',
         property: 'premium_tiers',
      },
   },
};

export const premiumTierIdsField: INodeProperties = {
   displayName: 'Premium Tier Names or IDs',
   name: 'premiumTierIds',
   type: 'multiOptions',
   default: [],
   typeOptions: {
      loadOptionsMethod: 'getPremiumTiers',
      loadOptionsDependsOn: ['publicationId.value'],
   },
   description:
      'Premium tiers to assign by ID. Can be combined with Premium Tier Names and takes precedence over Tier. Choose from the list, or specify IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
   routing: {
      send: {
         type: 'body',
         property: 'premium_tier_ids',
      },
   },
};

export const stripeCustomerIdField: INodeProperties = {
   displayName: 'Stripe Customer ID',
   name: 'stripeCustomerId',
   type: 'string',
   placeholder: 'e.g. cus_12345abcde',
   default: '',
   description: 'The Stripe customer ID associated with the subscriber',
   routing: {
      send: {
         type: 'body',
         property: 'stripe_customer_id',
      },
   },
};

export const subscriberTierField: INodeProperties = {
   displayName: 'Tier',
   name: 'tier',
   type: 'options',
   options: [
      { name: 'Free', value: 'free' },
      { name: 'Premium', value: 'premium' },
   ],
   default: 'free',
   description: 'The subscription tier to assign',
   routing: {
      send: {
         type: 'body',
         property: 'tier',
      },
   },
};

export const unwrapDataOutput = {
   postReceive: [
      {
         type: 'rootProperty' as const,
         properties: {
            property: 'data',
         },
      },
   ],
};

export async function noContentSuccess(
   this: IExecuteSingleFunctions,
   items: Array<INodeExecutionData>,
): Promise<Array<INodeExecutionData>> {
   return items.map((item) => ({
      json: {
         success: true,
      },
      pairedItem: item.pairedItem,
   }));
}

export const noContentOutput = {
   postReceive: [noContentSuccess],
};
