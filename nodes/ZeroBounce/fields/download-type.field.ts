import type { INodeProperties } from 'n8n-workflow';

import { Fields } from '../enums';

export enum DownloadTypeOptions {
	PHASE_1 = 'phase_1',
	PHASE_2 = 'phase_2',
	COMBINED = 'combined',
}

export const DownloadType: INodeProperties = {
	displayName: 'Download Type',
	name: Fields.DownloadType,
	type: 'options',
	noDataExpression: true,
	description:
		'Which validation results to download. Phase 2 and Combined are only available once phase 2 of the file is complete.',
	options: [
		{
			name: 'Phase 1',
			value: DownloadTypeOptions.PHASE_1,
			description: 'Only the results of the initial validation',
		},
		{
			name: 'Phase 2',
			value: DownloadTypeOptions.PHASE_2,
			description: 'Only the results of the catch-all validation (phase 2)',
		},
		{
			name: 'Combined',
			value: DownloadTypeOptions.COMBINED,
			description: 'The combined results of phase 1 and phase 2',
		},
	],
	default: `${DownloadTypeOptions.PHASE_1}`,
};
