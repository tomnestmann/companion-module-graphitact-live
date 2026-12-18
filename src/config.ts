import { type SomeCompanionConfigField } from '@companion-module/base'

export interface ModuleConfig {
	url: string
	apiKey: string
}

export function GetConfigFields(): SomeCompanionConfigField[] {
	return [
		{
			type: 'textinput',
			id: 'url',
			label: 'Graphitact Live URL',
			width: 8,
			default: 'https://graphitact.com',
		},
		{
			type: 'textinput',
			id: 'apiKey',
			label: 'API Key / Token',
			width: 8,
			default: '',
		},
	]
}
