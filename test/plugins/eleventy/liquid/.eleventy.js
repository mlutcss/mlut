import { join } from 'node:path';
import { eleventy } from '@mlut/plugins';

const __dirname = new URL('.', import.meta.url).pathname;

export default function (config) {
	config.addPassthroughCopy(join(__dirname, 'src/assets'));
	config.addPlugin(eleventy, {
		input: join(__dirname, 'src/assets/style.scss'),
		content: [
			join(__dirname, 'src/assets/script.*'),
			join(__dirname, 'src/_data/features.json'),
		],
	});

	return {
		dir: {
			input: join(__dirname, 'src'),
			output: join(__dirname, 'dist'),
			includes: '_includes',
			layouts: 'layouts',
			data: '_data',
		},
	};
}
