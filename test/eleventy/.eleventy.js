import { join } from 'node:path';
import ejsPlugin from '@11ty/eleventy-plugin-ejs';
import mlutPlugin from '@mlut/eleventy-plugin';

const __dirname = new URL('.', import.meta.url).pathname;

export default function (config) {
	config.addPlugin(ejsPlugin, {
		_with: false,
		localsName: 'it',
	});

  config.addPassthroughCopy(join(__dirname, 'src/assets'))
	config.addPlugin(mlutPlugin, {
		input: join(__dirname, 'src/assets/style.scss'),
		output: join(__dirname, 'dist/assets/style.css'),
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
