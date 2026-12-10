import type { INodeProperties } from 'n8n-workflow';

import { Fields } from '../enums';

export const AllowPhase2: INodeProperties = {
	displayName: 'Allow Phase 2',
	name: Fields.AllowPhase2,
	type: 'boolean',
	default: false,
	noDataExpression: true,
	description:
		'Whether to validate catch-all emails in a second phase after the initial validation. Requires Verify+ to be enabled on the account, and only runs when the initial validation finds more than 5 catch-all emails.',
};
