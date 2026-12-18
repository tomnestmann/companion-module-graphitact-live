import type { ModuleInstance } from './main.js'

export function UpdateActions(self: ModuleInstance): void {
	self.setActionDefinitions({
		take: {
			name: 'Playout: Take',
			options: [],
			callback: async () => {
				self.log('info', 'Triggering Playout Take')
			},
		},
		update: {
			name: 'Playout: Update',
			options: [],
			callback: async () => {
				self.log('info', 'Triggering Playout Update')
			},
		},
		take_out: {
			name: 'Playout: Take Out',
			options: [],
			callback: async () => {
				self.log('info', 'Triggering Playout Take Out')
			},
		},
		switch_mode: {
			name: 'Switch Mode (Designer / Playout)',
			options: [
				{
					id: 'mode',
					type: 'dropdown',
					label: 'Target Mode',
					default: 'playout',
					choices: [
						{ id: 'playout', label: 'Playout' },
						{ id: 'designer', label: 'Designer' },
					],
				},
			],
			callback: async (event) => {
				self.log('info', `Switching mode to: ${event.options.mode}`)
			},
		},
	})
}
