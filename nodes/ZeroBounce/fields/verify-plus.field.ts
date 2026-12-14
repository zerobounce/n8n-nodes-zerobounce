import type { INodeProperties } from 'n8n-workflow';

import { Fields } from '../enums';

export const VerifyPlus: INodeProperties = {
	displayName: 'Verify+',
	name: Fields.VerifyPlus,
	type: 'boolean',
	default: false,
	noDataExpression: true,
	description:
		'Whether to use Verify+ for this validation, even when it is disabled or set to prompt in your ZeroBounce account settings. Turning this off does not disable Verify+ if your account is set to enable it for all validations. Verify+ may send a test email to some addresses to confirm they are valid.',
};
