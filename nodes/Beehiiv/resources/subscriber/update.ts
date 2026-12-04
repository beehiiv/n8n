import type { INodeProperties } from 'n8n-workflow';

import {
   complimentaryGiftIdField,
   identifySubscriberBy,
   premiumTierIdsField,
   premiumTierNamesField,
   publicationSelect,
   stripeCustomerIdField,
   subscriberEmailField,
   subscriberTierField,
   subscriptionIdField,
} from '../../shared/descriptions';

const showOnlyForUpdate = {
   operation: ['update'],
   resource: ['subscriber'],
};

const showOnlyForUpdateByEmail = {
   ...showOnlyForUpdate,
   identifyBy: ['email'],
};

const showOnlyForUpdateById = {
   ...showOnlyForUpdate,
   identifyBy: ['id'],
};

export const subscriberUpdateDescription: Array<INodeProperties> = [
   {
      ...publicationSelect,
      displayOptions: { show: showOnlyForUpdate },
   },
   {
      ...identifySubscriberBy,
      displayOptions: { show: showOnlyForUpdate },
   },
   {
      ...subscriberEmailField,
      displayOptions: { show: showOnlyForUpdateByEmail },
   },
   {
      ...subscriptionIdField,
      displayOptions: { show: showOnlyForUpdateById },
   },
   {
      displayName: 'Update Fields',
      name: 'updateFields',
      type: 'collection',
      placeholder: 'Add Field',
      default: {},
      displayOptions: { show: showOnlyForUpdate },
      options: [
         {
            ...complimentaryGiftIdField,
         },
         {
            displayName: 'Custom Fields',
            name: 'customFields',
            type: 'fixedCollection',
            placeholder: 'Add Custom Field',
            default: {},
            typeOptions: {
               multipleValues: true,
            },
            description: 'Existing publication custom fields to update',
            options: [
               {
                  name: 'field',
                  displayName: 'Field',
                  values: [
                     {
                        displayName: 'Name',
                        name: 'name',
                        type: 'string',
                        default: '',
                     },
                     {
                        displayName: 'Value',
                        name: 'value',
                        type: 'string',
                        default: '',
                     },
                     {
                        displayName: 'Delete',
                        name: 'delete',
                        type: 'boolean',
                        default: false,
                        description:
                           'Whether to remove this custom field value from the subscriber. Ignores Value when enabled.',
                     },
                  ],
               },
            ],
            routing: {
               send: {
                  type: 'body',
                  property: 'custom_fields',
                  value: '={{$parameter.updateFields.customFields.field}}',
               },
            },
         },
         {
            displayName: 'New Email',
            name: 'newEmail',
            type: 'string',
            placeholder: 'e.g. new.reader@example.com',
            default: '',
            description: 'Replace the subscriber email address',
            routing: {
               send: {
                  type: 'body',
                  property: 'email',
               },
            },
         },
         {
            displayName: 'Newsletter List Names or IDs',
            name: 'newsletterListIds',
            type: 'multiOptions',
            default: [],
            typeOptions: {
               loadOptionsMethod: 'getNewsletterLists',
               loadOptionsDependsOn: ['publicationId.value'],
            },
            description:
               'Newsletter lists to subscribe the subscriber to. Adds to existing memberships and cannot be combined with Unsubscribe. Choose from the list, or specify IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
            routing: {
               send: {
                  type: 'body',
                  property: 'newsletter_list_ids',
               },
            },
         },
         {
            ...premiumTierNamesField,
         },
         {
            ...premiumTierIdsField,
         },
         {
            ...stripeCustomerIdField,
         },
         {
            ...subscriberTierField,
         },
         {
            displayName: 'Unsubscribe',
            name: 'unsubscribe',
            type: 'boolean',
            default: false,
            description: 'Whether to unsubscribe this person from the publication',
            routing: {
               send: {
                  type: 'body',
                  property: 'unsubscribe',
               },
            },
         },
         {
            displayName: 'Unsubscribe Newsletter List Names or IDs',
            name: 'unsubscribeNewsletterListIds',
            type: 'multiOptions',
            default: [],
            typeOptions: {
               loadOptionsMethod: 'getNewsletterLists',
               loadOptionsDependsOn: ['publicationId.value'],
            },
            description:
               'Newsletter lists to unsubscribe the subscriber from. Cannot overlap with Newsletter List Names or IDs. Choose from the list, or specify IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
            routing: {
               send: {
                  type: 'body',
                  property: 'unsubscribe_newsletter_list_ids',
               },
            },
         },
      ],
   },
];
